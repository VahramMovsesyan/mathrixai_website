import os
import sys

PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, PROJECT_ROOT)

import secrets
from datetime import timedelta

from flask import Flask
from flask_cors import CORS
from flask_marshmallow import Marshmallow

from backend.database.database import db

from backend.routes.blog import blog_bp
from backend.routes.career import career_bp
from backend.routes.auth import auth_bp, bcrypt, jwt

INSTANCE_FOLDER = os.path.join(PROJECT_ROOT, "backend", "instance")
os.makedirs(INSTANCE_FOLDER, exist_ok=True)

app = Flask(__name__, instance_path=INSTANCE_FOLDER)

app.config["JWT_SECRET_KEY"] = secrets.token_urlsafe(32)
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(hours=10)

bcrypt = bcrypt.init_app(app)
jwt = jwt.init_app(app)

CORS(app, supports_credentials=True)

DB_PATH = os.path.join(app.instance_path, "database.db")

app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{DB_PATH}'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)
ma = Marshmallow(app)

app.register_blueprint(auth_bp)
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