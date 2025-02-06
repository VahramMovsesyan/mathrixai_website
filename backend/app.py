from flask import Flask
from flask_cors import CORS
from flask_marshmallow import Marshmallow

from .database.database import db

from .routes.blog import blog_bp
from .routes.career import career_bp

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)
ma = Marshmallow(app)
CORS(app)

app.register_blueprint(blog_bp)
app.register_blueprint(career_bp)

with app.app_context():
  db.create_all()



# @app.route('/api/careers/<id>', methods=['DELETE'])
# def delete_career(id):
#   career = CareerModel.query.get(id)
#   if not career:
#     return jsonify({"message": "Career not found"}), 404
#
#   db.session.delete(career)
#   db.session.commit()
#   return jsonify({"message": "Career deleted"})



if __name__ == '__main__':
  app.run(host='0.0.0.0', port=5111, debug=True)