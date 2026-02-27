"""
SmartCourse Kenya DSS — routes/auth.py
POST /api/auth/login  — register-or-login by name + county
GET  /api/auth/me     — return current user from JWT
"""

import uuid
from flask import Blueprint, request, jsonify, g
from database import get_db
from auth_utils import create_token, require_auth

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/login", methods=["POST"])
def login():
    """
    Register-or-login: SmartCourse uses name + county as identity.
    No password needed — KCSE graduates just type their name and county.
    Returns a JWT token on success.
    """
    data = request.get_json(silent=True) or {}

    name   = str(data.get("name", "")).strip()[:120]
    county = str(data.get("county", "")).strip()[:80]
    level  = str(data.get("level", "KCSE Graduate")).strip()[:50]

    if not name or not county:
        return jsonify({"error": "name and county are required"}), 400

    with get_db() as db:
        # Check if user already exists (case-insensitive match)
        row = db.execute(
            "SELECT * FROM users WHERE LOWER(name) = LOWER(?) AND LOWER(county) = LOWER(?) LIMIT 1",
            (name, county)
        ).fetchone()

        if row:
            user = dict(row)
        else:
            # Create new user
            user_id = str(uuid.uuid4())
            db.execute(
                "INSERT INTO users (id, name, county, level) VALUES (?, ?, ?, ?)",
                (user_id, name, county, level)
            )
            user = {"id": user_id, "name": name, "county": county, "level": level}

    token = create_token(user["id"], user["name"], user["county"])
    first_name = user["name"].split()[0]

    return jsonify({
        "success": True,
        "token":   token,
        "userId":  user["id"],
        "name":    user["name"],
        "county":  user["county"],
        "level":   user["level"],
        "message": f"Karibu, {first_name}! 🎓"
    })


@auth_bp.route("/me", methods=["GET"])
@require_auth
def me():
    """Return the current user's profile from the database."""
    user_id = g.current_user["userId"]

    with get_db() as db:
        row = db.execute(
            "SELECT id, name, county, level, created_at FROM users WHERE id = ?",
            (user_id,)
        ).fetchone()

    if not row:
        return jsonify({"error": "User not found"}), 404

    return jsonify({"success": True, "user": dict(row)})