-- Run this script in MySQL Workbench before starting the Flask server

CREATE DATABASE IF NOT EXISTS cycle_tracking CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE cycle_tracking;

-- Flask-SQLAlchemy will auto-create tables on first run (db.create_all())
-- But you can also verify the schema here after running the app once:

-- SHOW TABLES;
-- DESCRIBE users;
-- DESCRIBE cycle_data;
-- DESCRIBE period_days;
-- DESCRIBE symptoms;
