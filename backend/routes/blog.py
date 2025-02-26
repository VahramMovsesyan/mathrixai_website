import os
import json

from flask import Blueprint, request, jsonify, send_from_directory
from werkzeug.utils import secure_filename

from ..model.blog import BlogModel
from ..schema.blog import BlogSchema
from ..database.database import db

blog_bp = Blueprint("blog_bp", __name__)

UPLOAD_FOLDER = os.path.join(os.getcwd(), "backend/uploads/blog")  # Convert to absolute path
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "webp"}

blog_schema = BlogSchema()
blogs_schema = BlogSchema(many=True)

if not os.path.exists(UPLOAD_FOLDER):
  os.makedirs(UPLOAD_FOLDER)

def allowed_file(filename):
  return "." in filename and filename.split(".")[-1] in ALLOWED_EXTENSIONS

@blog_bp.route("/api/blog/", methods=["POST"])
def add_blog():
  title = request.form.get("title")
  date = request.form.get("date")
  description = request.form.get("description")
  section = request.form.get("section")

  tags = json.loads(request.form.get("tags"))

  image = request.files.get("image") if "image" in request.files else None
  file_name = None

  if image and allowed_file(image.filename):
    file_name = secure_filename(image.filename)
    image.save(os.path.join(UPLOAD_FOLDER, file_name))

  new_blog = BlogModel(
    title=title,
    date=date,
    description=description,
    image=file_name,
    section=section,
    tags=tags,
  )

  db.session.add(new_blog)
  db.session.commit()

  return blog_schema.jsonify(new_blog)


@blog_bp.route("/api/blog/", methods=["GET"])
def get_blogs():
  all_blogs = BlogModel.query.all()
  blogs = [
    {
      "id": blog.id,
      "title": blog.title,
      "date": blog.date,
      "description": blog.description,
      "imagePath": f"http://localhost:5111/api/blog-images/{blog.image}" if blog.image else None,
      "section": blog.section,
      "tags": blog.tags
    }
    for blog in all_blogs
  ]

  return jsonify({
    "success": blogs,
  })

@blog_bp.route("/api/blog-images/<filename>")
def get_blog_image(filename):
  return send_from_directory(UPLOAD_FOLDER, filename)


