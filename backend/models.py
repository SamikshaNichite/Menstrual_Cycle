from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)
    name = db.Column(db.String(80))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    cycle = db.relationship('CycleData', backref='user', uselist=False, cascade='all, delete-orphan')
    period_days = db.relationship('PeriodDay', backref='user', cascade='all, delete-orphan')
    symptoms = db.relationship('Symptom', backref='user', cascade='all, delete-orphan')


class CycleData(db.Model):
    __tablename__ = 'cycle_data'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    last_period_start = db.Column(db.Date, nullable=False)
    average_cycle_length = db.Column(db.Integer, default=28)
    period_length = db.Column(db.Integer, default=5)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self):
        return {
            'lastPeriodStart': self.last_period_start.isoformat(),
            'averageCycleLength': self.average_cycle_length,
            'periodLength': self.period_length
        }


class PeriodDay(db.Model):
    __tablename__ = 'period_days'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    date = db.Column(db.Date, nullable=False)

    __table_args__ = (db.UniqueConstraint('user_id', 'date'),)

    def to_dict(self):
        return self.date.isoformat()


class Symptom(db.Model):
    __tablename__ = 'symptoms'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    date = db.Column(db.Date, nullable=False)
    symptoms = db.Column(db.JSON, nullable=False)  # list of symptom strings
    notes = db.Column(db.Text, default='')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'date': self.date.isoformat(),
            'symptoms': self.symptoms,
            'notes': self.notes
        }
