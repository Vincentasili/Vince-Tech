"""
SmartCourse Kenya DSS — auth_utils.py
JWT creation, verification, and Flask decorators.
"""

import os
import jwt
from datetime import datetime, timedelta, timezone
from functools import wraps
from flask import request, jsonify, g


JWT_SECRET   = os.getenv("JWT_SECRET", "change_me_in_production")
JWT_DAYS     = int(os.getenv("JWT_EXPIRES_DAYS", "7"))
JWT_ALGO     = "HS256"


def create_token(user_id: str, name: str, county: str) -> str:
    """Sign and return a JWT token for a user."""
    payload = {
        "userId": user_id,
        "name":   name,
        "county": county,
        "exp":    datetime.now(tz=timezone.utc) + timedelta(days=JWT_DAYS),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGO)


def decode_token(token: str) -> dict | None:
    """
    Decode and verify a JWT token.
    Returns the payload dict on success, None on any failure.
    """
    try:
        return jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGO])
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None


def _extract_bearer() -> str | None:
    """Pull the raw token string from the Authorization header."""
    auth = request.headers.get("Authorization", "")
    if auth.startswith("Bearer "):
        return auth.split(" ", 1)[1]
    return None


def optional_auth(f):
    """
    Decorator: attaches g.current_user if a valid token is present.
    Does NOT block the request if token is missing or invalid.
    """
    @wraps(f)
    def decorated(*args, **kwargs):
        token = _extract_bearer()
        g.current_user = decode_token(token) if token else None
        return f(*args, **kwargs)
    return decorated


def require_auth(f):
    """
    Decorator: returns 401 JSON if no valid Bearer token is present.
    Attaches g.current_user on success.
    """
    @wraps(f)
    def decorated(*args, **kwargs):
        token = _extract_bearer()
        if not token:
            return jsonify({"error": "Authentication required"}), 401
        payload = decode_token(token)
        if not payload:
            return jsonify({"error": "Invalid or expired token"}), 401
        g.current_user = payload
        return f(*args, **kwargs)
    return decorated