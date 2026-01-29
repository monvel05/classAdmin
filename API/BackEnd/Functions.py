from flask import jsonify
import BackEnd.GlobalInfo.ResponseMessages as responses
import BackEnd.GlobalInfo.Keys as ColabsKey
import mysql.connector
from mysql.connector import Error

# Helper function to get database connection
def get_db_connection():
    """Gets database connection"""
    try:
        connection, cursor = ColabsKey.get_mysql_connection()
        return connection, cursor
    except Exception as e:
        print(f"Connection Error: {e}")
        return None, None

# ========== USER FUNCTIONS ==========

def fnGetUsers():
    try:
        connection, cursor = get_db_connection()
        if not connection or not cursor:
            objResponse = responses.err500.copy()
            objResponse['Error'] = "Could not connect to database"
            return jsonify(objResponse)
        
        finalUsersArray = []
        
        # MySQL query to get users
        query = "SELECT * FROM users"
        cursor.execute(query)
        usersList = cursor.fetchall()
        
        if len(usersList) != 0:
            for user in usersList:
                formattedUser = {
                    "id": user["id"],
                    "name": user["name"],
                    "surname": user["surname"],
                    "genre": user["genre"],
                    "studentId": user["studentId"]
                }
                finalUsersArray.append(formattedUser)
        
        objResponse = responses.succ200.copy()
        objResponse['Response'] = finalUsersArray
        return jsonify(objResponse)
    except Exception as e:
        print(f"Error in fnGetUsers: {e}")
        objResponse = responses.err500.copy()
        objResponse['Error'] = str(e)
        return jsonify(objResponse)
    finally:
        if connection and connection.is_connected():
            connection.commit()

def fnDelUser(id):
    try:
        connection, cursor = get_db_connection()
        if not connection or not cursor:
            objResponse = responses.err500.copy()
            objResponse['Error'] = "Could not connect to database"
            return jsonify(objResponse)
        
        # Delete user in MySQL
        query = "DELETE FROM users WHERE id = %s"
        cursor.execute(query, (int(id),))
        
        if cursor.rowcount == 0:
            objResponse = responses.err401.copy()
            objResponse['Message'] = "User not found"
            return jsonify(objResponse)
        
        objResponse = responses.succ200.copy()
        objResponse['Message'] = "User deleted successfully"
        return jsonify(objResponse)
    except Exception as e:
        print(f"Error in fnDelUser: {e}")
        objResponse = responses.err500.copy()
        objResponse['Error'] = str(e)
        return jsonify(objResponse)
    finally:
        if connection and connection.is_connected():
            connection.commit()

def fnPutUser(id, name, surname, genre, studentId):
    try:
        connection, cursor = get_db_connection()
        if not connection or not cursor:
            objResponse = responses.err500.copy()
            objResponse['Error'] = "Could not connect to database"
            return jsonify(objResponse)
        
        # Update user in MySQL
        query = """
        UPDATE users 
        SET name = %s, surname = %s, genre = %s, studentId = %s
        WHERE id = %s
        """
        cursor.execute(query, (name, surname, genre, studentId, int(id)))
        
        if cursor.rowcount == 0:
            objResponse = responses.err401.copy()
            objResponse['Message'] = "User not found"
            return jsonify(objResponse)
        
        objResponse = responses.succ200.copy()
        objResponse['Message'] = "User updated successfully"
        return jsonify(objResponse)
    except Exception as e:
        print(f"Error in fnPutUser: {e}")
        objResponse = responses.err500.copy()
        objResponse['Error'] = str(e)
        return jsonify(objResponse)
    finally:
        if connection and connection.is_connected():
            connection.commit()

def fnPostUser(name, surname, genre, studentId):
    try:
        connection, cursor = get_db_connection()
        if not connection or not cursor:
            objResponse = responses.err500.copy()
            objResponse['Error'] = "Could not connect to database"
            return jsonify(objResponse)
        
        # Check if studentId already exists
        check_query = "SELECT id FROM users WHERE studentId = %s"
        cursor.execute(check_query, (studentId,))
        existing_user = cursor.fetchone()
        
        if existing_user:
            objResponse = responses.err203.copy()
            objResponse['Message'] = "Student ID already exists"
            return jsonify(objResponse)
        
        # Insert new user in MySQL
        query = """
        INSERT INTO users (name, surname, genre, studentId) 
        VALUES (%s, %s, %s, %s)
        """
        cursor.execute(query, (name, surname, genre, studentId))
        
        objResponse = responses.succ200.copy()
        objResponse['Message'] = "User created successfully"
        objResponse['id'] = cursor.lastrowid  # Returns generated ID
        return jsonify(objResponse)
    except Exception as e:
        print(f"Error in fnPostUser: {e}")
        objResponse = responses.err500.copy()
        objResponse['Error'] = str(e)
        return jsonify(objResponse)
    finally:
        if connection and connection.is_connected():
            connection.commit()

# ========== END USER FUNCTIONS ==========
