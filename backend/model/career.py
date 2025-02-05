import uuid
from flask_sqlalchemy import SQLAlchemy
from ..config.enums import EmploymentTypes

db = SQLAlchemy()

class CareerModel(db.Model):
  __tablename__ = 'careers'

  id = db.Column(db.String, primary_key=True, default=lambda: str(uuid.uuid4()))
  title = db.Column(db.String(100), nullable=False)
  responsibilities = db.Column(db.PickleType, nullable=False)
  requirements = db.Column(db.PickleType, nullable=False)
  employmentType = db.Column(db.Enum(EmploymentTypes), nullable=False)
  location = db.Column(db.String, nullable=False)
  deadline = db.Column(db.String, nullable=False)
