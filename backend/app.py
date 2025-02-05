from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_marshmallow import Marshmallow
from .config.enums import EmploymentTypes
from .schema.career import CareerSchema
from .model.career import CareerModel, db

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///careers.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)
ma = Marshmallow(app)

CORS(app)

career_schema = CareerSchema()
careers_schema = CareerSchema(many=True)

with app.app_context():
  db.create_all()

@app.route('/api/careers/', methods=['POST'])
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

# Route to Get All Careers
@app.route('/api/careers/', methods=['GET'])
def get_careers():
  all_careers = CareerModel.query.all()
  return jsonify({
    "success": careers_schema.dump(all_careers),
  })

# Route to Get Single Career by ID
@app.route('/api/careers/<id>', methods=['GET'])
def get_career(id):
  career = CareerModel.query.get(id)
  if not career:
    return jsonify({"message": "Career not found"}), 404
  return career_schema.jsonify(career)

# Route to Update a Career
@app.route('/api/careers/<id>', methods=['PUT'])
def update_career(id):
  career = CareerModel.query.get(id)
  if not career:
    return jsonify({"message": "Career not found"}), 404

  data = request.json
  career.title = data['title']
  career.responsibilities = data['responsibilities']
  career.requirements = data['requirements']
  career.employmentType = EmploymentTypes(data['employmentType'])
  career.location = data['location']
  career.deadline = data['deadline']

  db.session.commit()
  return career_schema.jsonify(career)

# Route to Delete a Career
@app.route('/api/careers/<id>', methods=['DELETE'])
def delete_career(id):
  career = CareerModel.query.get(id)
  if not career:
    return jsonify({"message": "Career not found"}), 404

  db.session.delete(career)
  db.session.commit()
  return jsonify({"message": "Career deleted"})

if __name__ == '__main__':
  app.run(host='0.0.0.0', port=5111, debug=True)