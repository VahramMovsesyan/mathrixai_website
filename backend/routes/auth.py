from datetime import timedelta
from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, get_jwt_identity
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager, jwt_required

auth_bp = Blueprint("auth_bp", __name__)

bcrypt = Bcrypt()
jwt = JWTManager()

users = {
  "sven.badalyan@gmail.com":  bcrypt.generate_password_hash("Ararat1915..").decode("utf-8")
}

@auth_bp.route("/api/auth/login/", methods=["POST"])
def login():
  data = request.get_json()
  email = data['email']
  password = data['password']
  remember = data['remember']

  if email not in users:
    return jsonify({"error": {
      "email": "User doesn't exist"
    }}), 401

  if not bcrypt.check_password_hash(users[email], password):
    return jsonify({"error": {
      "password": "Password doesn't match"
    }}), 401

  expires = timedelta(days=30) if remember else timedelta(hours=8)
  access_token = create_access_token(identity=email, expires_delta=expires)

  return jsonify({"success": access_token}), 200

@auth_bp.route("/api/auth/protected/", methods=["GET"])
@jwt_required()
def protected():
    current_user = get_jwt_identity()
    return jsonify({"success": current_user}), 200