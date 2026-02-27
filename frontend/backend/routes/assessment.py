"""
SmartCourse Kenya DSS — routes/assessment.py
POST /api/assessment/submit  — save WSM results to DB
GET  /api/assessment/history — fetch user's past submissions
GET  /api/assessment/stats   — aggregate public stats
"""

import uuid
import json
from flask import Blueprint, request, jsonify, g
from database import get_db
from auth_utils import optional_auth, require_auth

assessment_bp = Blueprint("assessment", __name__)


@assessment_bp.route("/submit", methods=["POST"])
@optional_auth  # works with or without JWT
def submit():
    """
    Save a completed WSM assessment result.
    Called automatically by _doComputeWSM() in script.js after
    the Weighted Scoring Model finishes computing recommendations.
    """
    data = request.get_json(silent=True) or {}

    top_result = data.get("topResult")
    top_score  = data.get("topScore")

    if not top_result or top_score is None:
        return jsonify({"error": "topResult and topScore are required"}), 400

    # Resolve user ID: prefer JWT claim, fall back to body field
    user_id = None
    if g.current_user:
        user_id = g.current_user.get("userId")
    if not user_id:
        user_id = data.get("studentId")

    assessment_id = str(uuid.uuid4())

    with get_db() as db:
        db.execute(
            """INSERT INTO assessments
                (id, user_id, grade, subject_cluster, school_type, interests,
                 career_goal, income_bracket, helb, top_result, top_score, all_results)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (
                assessment_id,
                user_id,
                data.get("grade"),
                data.get("subjectCluster"),
                data.get("schoolType"),
                json.dumps(data.get("interests", [])),
                data.get("career"),
                data.get("income"),
                data.get("helb"),
                str(top_result)[:255],
                int(top_score),
                json.dumps(data.get("allResults", [])),
            )
        )

    return jsonify({
        "success":      True,
        "assessmentId": assessment_id,
        "message":      "Assessment saved successfully"
    })


@assessment_bp.route("/history", methods=["GET"])
@require_auth  # must be logged in
def history():
    """Return the last 10 assessments for the authenticated user."""
    user_id = g.current_user["userId"]

    with get_db() as db:
        rows = db.execute(
            """SELECT id, grade, subject_cluster, career_goal,
                      top_result, top_score, created_at
               FROM assessments
               WHERE user_id = ?
               ORDER BY created_at DESC
               LIMIT 10""",
            (user_id,)
        ).fetchall()

    return jsonify({
        "success":     True,
        "assessments": [dict(r) for r in rows]
    })


@assessment_bp.route("/stats", methods=["GET"])
def stats():
    """
    Public aggregate stats — no auth required.
    Useful for a dashboard or admin overview panel.
    """
    with get_db() as db:
        total_assessments = db.execute(
            "SELECT COUNT(*) AS count FROM assessments"
        ).fetchone()["count"]

        total_users = db.execute(
            "SELECT COUNT(*) AS count FROM users"
        ).fetchone()["count"]

        avg_score_row = db.execute(
            "SELECT ROUND(AVG(top_score), 1) AS avg FROM assessments"
        ).fetchone()
        avg_score = avg_score_row["avg"] if avg_score_row else None

        top_courses = db.execute(
            """SELECT top_result AS course, COUNT(*) AS count
               FROM assessments
               GROUP BY top_result
               ORDER BY count DESC
               LIMIT 5"""
        ).fetchall()

    return jsonify({
        "success": True,
        "stats": {
            "totalAssessments":       total_assessments,
            "totalUsers":             total_users,
            "averageTopScore":        avg_score,
            "topRecommendedCourses":  [dict(r) for r in top_courses],
        }
    })