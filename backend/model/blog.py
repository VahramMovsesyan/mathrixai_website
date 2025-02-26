import uuid
from ..database.database import db
from sqlalchemy.dialects.postgresql import JSON


class BlogModel(db.Model):
  __tablename__ = 'blogs'

  id = db.Column(db.String, primary_key=True, default=lambda: str(uuid.uuid4()))
  title = db.Column(db.String(100), nullable=False)
  description = db.Column(db.String(1000), nullable=False)
  date = db.Column(db.String, nullable=False)
  image = db.Column(db.String(), nullable=True)
  imagePath = db.Column(db.String(), nullable=True)
  section = db.Column(db.String(), nullable=True)
  tags = db.Column(JSON, nullable=True)
