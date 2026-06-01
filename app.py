from flask import Flask, render_template, request, redirect
from flask_mysqldb import MySQL

app = Flask(__name__)

# =========================
# MySQL Configuration
# =========================

app.config['MYSQL_HOST'] = 'localhost'
app.config['MYSQL_USER'] = 'root'
app.config['MYSQL_PASSWORD'] = '123456789'
app.config['MYSQL_DB'] = 'medication_db'

mysql = MySQL(app)

# =========================
# Home Page
# =========================

@app.route('/')
def index():

    cur = mysql.connection.cursor()

    cur.execute("SELECT * FROM medications")

    medications = cur.fetchall()

    cur.close()

    return render_template('index.html', medications=medications)


# =========================
# Add Medication
# =========================

@app.route('/add', methods=['POST'])
def add_medication():

    patient_name = request.form['patient_name']
    medicine_name = request.form['medicine_name']
    dosage = request.form['dosage']
    medicine_time = request.form['medicine_time']

    cur = mysql.connection.cursor()

    cur.execute("""
        INSERT INTO medications
        (patient_name, medicine_name, dosage, medicine_time)
        VALUES (%s, %s, %s, %s)
    """, (patient_name, medicine_name, dosage, medicine_time))

    mysql.connection.commit()

    cur.close()

    return redirect('/')


# =========================
# Delete Medication
# =========================

@app.route('/delete/<int:id>')
def delete_medication(id):

    cur = mysql.connection.cursor()

    cur.execute("DELETE FROM medications WHERE id=%s", (id,))

    mysql.connection.commit()

    cur.close()

    return redirect('/')


# =========================
# Run Application
# =========================

if __name__ == '__main__':
    app.run(debug=True)