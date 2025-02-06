from flask_marshmallow import Marshmallow
from ..model.blog import BlogModel

ma = Marshmallow()

class BlogSchema(ma.SQLAlchemyAutoSchema):
  class Meta:
    model = BlogModel
    include_fk = True