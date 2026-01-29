from flask import Flask,jsonify,request
from flask_cors import CORS, cross_origin
import BackEnd.Functions as CallMethod
import BackEnd.GlobalInfo.ResponseMessages as respuestas

app = Flask(__name__)
CORS(app)

@app.route('/getUsers',methods=["GET"])
@cross_origin(allow_headers=['Content-Type'])
def getUsers():
    try:
        objResult=CallMethod.fnGetUsers()
        return objResult
    except Exception as e:
        print("No se pudo leer los usuarios")
        return jsonify(respuestas.err500)


@app.route('/delUser/<id>',methods=["DELETE"])
@cross_origin(allow_headers=['Content-Type'])
def deleteUser(id):
    try:
        objResult=CallMethod.fnDelUser(id)
        return objResult
    except Exception as e:
        print("No se pudo eliminar el usuario")
        return jsonify(respuestas.err500)

@app.route('/putUser',methods=["PUT"])
@cross_origin(allow_headers=['Content-Type'])
def putUser():
    try:
        id=request.json['id']
        name=request.json['name']
        surname=request.json['surname']
        genre=request.json['genre']
        studentId=request.json['studentId']
        print(id,name,surname,genre, studentId)
        objResult=CallMethod.fnPutUser(id,name,surname,genre,studentId)
        return objResult
    except Exception as e:
        print("No se pudo actualizar el usuario")
        return jsonify(respuestas.err500)

@app.route('/newUser',methods=["POST"])
@cross_origin(allow_headers=['Content-Type'])
def postUser():
    try:
        name=request.json['name']
        surname=request.json['surname']
        genre=request.json['genre']
        studentId=request.json['studentId']
        objResult=CallMethod.fnPostUser(name,surname,genre,studentId)
        return objResult
    except Exception as e:
        print("No se pudo leer el usuario")
        return jsonify(respuestas.err500)

if __name__ == '__main__':
    app.run("0.0.0.0", 3000, debug=True)