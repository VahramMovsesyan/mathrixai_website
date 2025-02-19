from flask import Blueprint, request
from email.message import EmailMessage

contact_bp = Blueprint("contact_bp", __name__)

@contact_bp.route("/api/contact/", methods=["POST"])
def add_blog():
  full_name = request.form.get("fullName")
  email = request.form.get("email")
  message = request.form.get("message")




