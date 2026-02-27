"""
SmartCourse Kenya DSS — app.py
Main Flask application entry point.

Run in development:
    python app.py

Run in production (Gunicorn):
    gunicorn app:app --bind 0.0.0.0:5000 --workers 2
"""

import os
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

from database import init_db
from routes.auth       import auth_bp
from routes.assessment import assessment_bp
from routes.advisory   import advisory_bp

# ── Load environment variables from .env ─────────────────────────────────────
load_dotenv()

# ── Create Flask app ──────────────────────────────────────────────────────────
app = Flask(__name__)

# ── CORS ──────────────────────────────────────────────────────────────────────
# Allow the frontend (served from file:// or localhost) to call the API.
# In production, replace CORS_ORIGINS in .env with your actual domain.
raw_origins = os.getenv("CORS_ORIGINS", "")
allowed_origins = [o.strip() for o in raw_origins.split(",") if o.strip()]

CORS(
    app,
    origins=allowed_origins if allowed_origins else "*",
    methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
    supports_credentials=True,
)

# ── Register blueprints (routes) ─────────────────────────────────────────────
app.register_blueprint(auth_bp,       url_prefix="/api/auth")
app.register_blueprint(assessment_bp, url_prefix="/api/assessment")
app.register_blueprint(advisory_bp,   url_prefix="/api/advisory")


# ── Health check ─────────────────────────────────────────────────────────────
@app.route("/api/health")
def health():
    """
    Used by the frontend's checkBackendStatus() function.
    Shows ✅ Backend Online in the topbar when the server is running.
    """
    from datetime import datetime, timezone
    return jsonify({
        "status":      "ok",
        "service":     "SmartCourse Kenya DSS API",
        "version":     "1.0.0",
        "timestamp":   datetime.now(tz=timezone.utc).isoformat(),
        "environment": os.getenv("FLASK_ENV", "development"),
    })


# ── 404 handler ───────────────────────────────────────────────────────────────
@app.errorhandler(404)
def not_found(_err):
    return jsonify({"error": "Endpoint not found"}), 404


# ── Global error handler ──────────────────────────────────────────────────────
@app.errorhandler(500)
def server_error(_err):
    return jsonify({"error": "Internal server error"}), 500


# ── Startup ───────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    # Initialise database tables on startup
    init_db()

    port = int(os.getenv("FLASK_PORT", 5000))
    debug = os.getenv("FLASK_DEBUG", "1") == "1"

    print()
    print("╔══════════════════════════════════════════════╗")
    print("║   SmartCourse Kenya DSS — Backend API v1.0   ║")
    print("╠══════════════════════════════════════════════╣")
    print(f"║  🚀 Server running on  http://localhost:{port}  ║")
    print(f"║  🐍 Runtime:           Python / Flask         ║")
    print(f"║  🌍 Environment:       {os.getenv('FLASK_ENV','development'):<22}║")
    print(f"║  📡 API base:          /api                   ║")
    print("╚══════════════════════════════════════════════╝")
    print()

    app.run(host="0.0.0.0", port=port, debug=debug)