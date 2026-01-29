"""
Keys.py - Configuración de conexión a MySQL para el proyecto
"""

import os
import mysql.connector
from mysql.connector import Error
from dotenv import load_dotenv

load_dotenv()

DB_CONFIG = {
    'host': os.getenv('DB_HOST'),        
    'database': os.getenv('DB_NAME'),    
    'user': os.getenv('DB_USER'),            
    'password': os.getenv('DB_PASSWORD'),      
    'port': os.getenv('DB_PORT'),          
    'charset': 'utf8mb4',
    'autocommit': False 
}

mysql_connection = None
mysql_cursor = None


def get_mysql_connection():
    global mysql_connection, mysql_cursor
    
    try:
        
        if mysql_connection is None or not mysql_connection.is_connected():
            mysql_connection = mysql.connector.connect(**DB_CONFIG)
            mysql_cursor = mysql_connection.cursor(dictionary=True)
            print(f"✅ Conexión MySQL establecida a {DB_CONFIG['database']}")
        
        return mysql_connection, mysql_cursor
        
    except Error as e:
        print(f"❌ Error al conectar a MySQL: {e}")
        print(f"   Configuración usada: host={DB_CONFIG['host']}, db={DB_CONFIG['database']}")
        return None, None
        
    except Exception as e:
        print(f"❌ Error inesperado: {e}")
        return None, None

def close_mysql_connection():
    global mysql_connection, mysql_cursor
    
    try:
        if mysql_cursor:
            mysql_cursor.close()
            mysql_cursor = None
            
        if mysql_connection and mysql_connection.is_connected():
            mysql_connection.close()
            mysql_connection = None
            print("✅ Conexión MySQL cerrada")
            
    except Exception as e:
        print(f"⚠️  Error al cerrar conexión: {e}")

