from flask_marshmallow import Marshmallow
from marshmallow_enum import EnumField
from ..config.enums import EmploymentTypes
from ..model.career import CareerModel

ma = Marshmallow()

class CareerSchema(ma.SQLAlchemyAutoSchema):
  employmentType = EnumField(EmploymentTypes, by_value=True)

  class Meta:
    model = CareerModel
    include_fk = True