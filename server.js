require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pool = require("./db/db");

const app = express();

app.use(cors());
app.use(express.json());

/* ========================================================= */
/* ===================== DATABASE TEST ===================== */
/* ========================================================= */

pool.connect()
.then(() => {

  console.log("PostgreSQL Connected");

})
.catch((err) => {

  console.log(err);

});

/* ========================================================= */
/* ========================= HOME ========================== */
/* ========================================================= */

app.get("/", (req, res) => {

  res.send("Clinic Server Running...");

});

/* ========================================================= */
/* ========================= LOGIN ========================= */
/* ========================================================= */

app.post("/login", async (req, res) => {

  try {

    const {

      username,
      password

    } = req.body;

    const result = await pool.query(

      `SELECT * FROM users
       WHERE username = $1
       AND password = $2`,

      [
        username,
        password
      ]

    );

    if(result.rows.length === 0){

      return res.status(401).json({

        message: "Invalid username or password"

      });

    }

    res.json({

      message: "Login Success",

      user: result.rows[0]

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* ========================================================= */
/* ====================== APPOINTMENTS ===================== */
/* ========================================================= */

/* GET */

app.get("/appointments", async (req, res) => {

  try {

    const result = await pool.query(

      "SELECT * FROM appointments ORDER BY id DESC"

    );

    res.json(result.rows);

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* POST */

app.post("/appointments", async (req, res) => {

  try {

    const {

      name,
      phone,
      doctor,
      visit_type,
      appointment_date,
      appointment_time,
      status

    } = req.body;

    const result = await pool.query(

      `INSERT INTO appointments
      (
        name,
        phone,
        doctor,
        visit_type,
        appointment_date,
        appointment_time,
        status
      )

      VALUES
      (
        $1,$2,$3,$4,$5,$6,$7
      )

      RETURNING *`,

      [

        name,
        phone,
        doctor,
        visit_type,
        appointment_date,
        appointment_time,
        status

      ]

    );

    res.json({

      message: "Appointment Added",

      data: result.rows[0]

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* DELETE */

app.delete("/appointments/:id", async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(

      "DELETE FROM appointments WHERE id = $1",

      [id]

    );

    res.json({

      message: "Appointment Deleted"

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* UPDATE */

app.put("/appointments/:id", async (req, res) => {

  try {

    const { id } = req.params;

    const {

      name,
      phone,
      doctor,
      visit_type,
      appointment_date,
      appointment_time,
      status

    } = req.body;

    const result = await pool.query(

      `UPDATE appointments

       SET

       name = $1,
       phone = $2,
       doctor = $3,
       visit_type = $4,
       appointment_date = $5,
       appointment_time = $6,
       status = $7

       WHERE id = $8

       RETURNING *`,

      [

        name,
        phone,
        doctor,
        visit_type,
        appointment_date,
        appointment_time,
        status,
        id

      ]

    );

    res.json({

      message: "Appointment Updated",

      data: result.rows[0]

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* ========================================================= */
/* ======================== DOCTORS ======================== */
/* ========================================================= */

/* GET */

app.get("/doctors", async (req, res) => {

  try {

    const result = await pool.query(

      "SELECT * FROM doctors ORDER BY id DESC"

    );

    res.json(result.rows);

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* POST */

app.post("/doctors", async (req, res) => {

  try {

    const {

      name,
      specialty,
      phone

    } = req.body;

    const result = await pool.query(

      `INSERT INTO doctors
      (
        name,
        specialty,
        phone
      )

      VALUES
      (
        $1,$2,$3
      )

      RETURNING *`,

      [

        name,
        specialty,
        phone

      ]

    );

    res.json({

      message: "Doctor Added",

      data: result.rows[0]

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* DELETE */

app.delete("/doctors/:id", async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(

      "DELETE FROM doctors WHERE id = $1",

      [id]

    );

    res.json({

      message: "Doctor Deleted"

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* UPDATE */

app.put("/doctors/:id", async (req, res) => {

  try {

    const { id } = req.params;

    const {

      name,
      specialty,
      phone

    } = req.body;

    const result = await pool.query(

      `UPDATE doctors

       SET

       name = $1,
       specialty = $2,
       phone = $3

       WHERE id = $4

       RETURNING *`,

      [

        name,
        specialty,
        phone,
        id

      ]

    );

    res.json({

      message: "Doctor Updated",

      data: result.rows[0]

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* ========================================================= */
/* ======================== PATIENTS ======================= */
/* ========================================================= */

/* GET */

app.get("/patients", async (req, res) => {

  try {

    const result = await pool.query(

      "SELECT * FROM patients ORDER BY id DESC"

    );

    res.json(result.rows);

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* POST */

app.post("/patients", async (req, res) => {

  try {

    const {

      name,
      phone,
      age,
      gender,
      address

    } = req.body;

    const result = await pool.query(

      `INSERT INTO patients
      (
        name,
        phone,
        age,
        gender,
        address
      )

      VALUES
      (
        $1,$2,$3,$4,$5
      )

      RETURNING *`,

      [

        name,
        phone,
        age,
        gender,
        address

      ]

    );

    res.json({

      message: "Patient Added",

      data: result.rows[0]

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* DELETE */

app.delete("/patients/:id", async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(

      "DELETE FROM patients WHERE id = $1",

      [id]

    );

    res.json({

      message: "Patient Deleted"

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* UPDATE */

app.put("/patients/:id", async (req, res) => {

  try {

    const { id } = req.params;

    const {

      name,
      phone,
      age,
      gender,
      address

    } = req.body;

    const result = await pool.query(

      `UPDATE patients

       SET

       name = $1,
       phone = $2,
       age = $3,
       gender = $4,
       address = $5

       WHERE id = $6

       RETURNING *`,

      [

        name,
        phone,
        age,
        gender,
        address,
        id

      ]

    );

    res.json({

      message: "Patient Updated",

      data: result.rows[0]

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* ========================================================= */
/* ======================== INVOICES ======================= */
/* ========================================================= */

/* GET */

app.get("/invoices", async (req, res) => {

  try {

    const result = await pool.query(

      "SELECT * FROM invoices ORDER BY id DESC"

    );

    res.json(result.rows);

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* POST */

app.post("/invoices", async (req, res) => {

  try {

    const {

      patient_name,
      doctor_name,
      service_type,
      amount

    } = req.body;

    const result = await pool.query(

      `INSERT INTO invoices
      (
        patient_name,
        doctor_name,
        service_type,
        amount
      )

      VALUES
      (
        $1,$2,$3,$4
      )

      RETURNING *`,

      [

        patient_name,
        doctor_name,
        service_type,
        amount

      ]

    );

    res.json({

      message: "Invoice Added",

      data: result.rows[0]

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* DELETE */

app.delete("/invoices/:id", async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(

      "DELETE FROM invoices WHERE id = $1",

      [id]

    );

    res.json({

      message: "Invoice Deleted"

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* UPDATE */

app.put("/invoices/:id", async (req, res) => {

  try {

    const { id } = req.params;

    const {

      patient_name,
      doctor_name,
      service_type,
      amount

    } = req.body;

    const result = await pool.query(

      `UPDATE invoices

       SET

       patient_name = $1,
       doctor_name = $2,
       service_type = $3,
       amount = $4

       WHERE id = $5

       RETURNING *`,

      [

        patient_name,
        doctor_name,
        service_type,
        amount,
        id

      ]

    );

    res.json({

      message: "Invoice Updated",

      data: result.rows[0]

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* ========================================================= */
/* ==================== DASHBOARD STATS ==================== */
/* ========================================================= */

app.get("/dashboard/stats", async (req, res) => {

  try {

    const patients =
    await pool.query(
      "SELECT COUNT(*) FROM patients"
    );

    const appointments =
    await pool.query(
      "SELECT COUNT(*) FROM appointments"
    );

    const doctors =
    await pool.query(
      "SELECT COUNT(*) FROM doctors"
    );

    const invoices =
    await pool.query(
      "SELECT COALESCE(SUM(amount),0) FROM invoices"
    );

    res.json({

      patients:
      patients.rows[0].count,

      appointments:
      appointments.rows[0].count,

      doctors:
      doctors.rows[0].count,

      revenue:
      invoices.rows[0].coalesce

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});

/* ========================================================= */
/* ===================== START SERVER ====================== */
/* ========================================================= */

const PORT = 3000;

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`);

});