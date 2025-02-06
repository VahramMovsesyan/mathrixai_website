from flask import Blueprint, request, jsonify

from ..model.career import CareerModel
from ..schema.career import CareerSchema
from ..database.database import db
from ..config.enums import EmploymentTypes

career_bp = Blueprint("career_bp", __name__)

career_schema = CareerSchema()
careers_schema = CareerSchema(many=True)

@career_bp.route("/api/career/", methods=["POST"])
def add_career():
  data = request.json
  new_career = CareerModel(
    title=data['title'],
    responsibilities=data['responsibilities'],
    requirements=data['requirements'],
    employmentType=EmploymentTypes(data['employmentType']),
    location=data['location'],
    deadline=data['deadline']
  )
  db.session.add(new_career)
  db.session.commit()

  return career_schema.jsonify(new_career)


@career_bp.route("/api/career/", methods=["GET"])
def get_careers():
  all_careers = CareerModel.query.all()
  return jsonify({
    "success": careers_schema.dump(all_careers),
  })


