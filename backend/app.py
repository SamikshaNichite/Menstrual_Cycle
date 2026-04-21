from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, timedelta, date
import jwt
import functools

from config import Config
from models import db, User, CycleData, PeriodDay, Symptom

app = Flask(__name__)
app.config.from_object(Config)
db.init_app(app)
CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})

# ── Health check ────────────────────────────────────────────────────────────

@app.route('/')
def index():
    return jsonify({'status': 'ok', 'message': 'CycleTracking API is running'})

# ── Auth helper ──────────────────────────────────────────────────────────────

def token_required(f):
    @functools.wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization', '').replace('Bearer ', '')
        if not token:
            return jsonify({'error': 'Token missing'}), 401
        try:
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=['HS256'])
            current_user = User.query.get(data['user_id'])
            if not current_user:
                return jsonify({'error': 'User not found'}), 401
        except jwt.ExpiredSignatureError:
            return jsonify({'error': 'Token expired'}), 401
        except jwt.InvalidTokenError:
            return jsonify({'error': 'Invalid token'}), 401
        return f(current_user, *args, **kwargs)
    return decorated

def make_token(user_id):
    payload = {
        'user_id': user_id,
        'exp': datetime.utcnow() + timedelta(hours=app.config['JWT_EXPIRY_HOURS'])
    }
    return jwt.encode(payload, app.config['SECRET_KEY'], algorithm='HS256')

# ── Auth routes ───────────────────────────────────────────────────────────────

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    email, password = data.get('email', '').strip(), data.get('password', '')
    if not email or len(password) < 6:
        return jsonify({'error': 'Valid email and password (min 6 chars) required'}), 400
    if User.query.filter_by(email=email).first():
        return jsonify({'error': 'Email already registered'}), 409

    user = User(
        email=email,
        password_hash=generate_password_hash(password),
        name=data.get('name', email.split('@')[0])
    )
    db.session.add(user)
    db.session.flush()

    # Default cycle data
    cycle = CycleData(
        user_id=user.id,
        last_period_start=date.today(),
        average_cycle_length=28,
        period_length=5
    )
    db.session.add(cycle)
    db.session.commit()

    return jsonify({'token': make_token(user.id), 'name': user.name, 'email': user.email}), 201


@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(email=data.get('email', '').strip()).first()
    if not user or not check_password_hash(user.password_hash, data.get('password', '')):
        return jsonify({'error': 'Invalid credentials'}), 401
    return jsonify({'token': make_token(user.id), 'name': user.name, 'email': user.email})

# ── Cycle routes ──────────────────────────────────────────────────────────────

@app.route('/api/cycle', methods=['GET'])
@token_required
def get_cycle(current_user):
    cycle = current_user.cycle
    if not cycle:
        return jsonify({'error': 'No cycle data found'}), 404
    period_days = [p.to_dict() for p in current_user.period_days]
    return jsonify({**cycle.to_dict(), 'periodDays': period_days})


@app.route('/api/cycle', methods=['PUT'])
@token_required
def update_cycle(current_user):
    data = request.get_json()
    cycle = current_user.cycle
    if not cycle:
        cycle = CycleData(user_id=current_user.id, last_period_start=date.today())
        db.session.add(cycle)

    if 'lastPeriodStart' in data:
        cycle.last_period_start = datetime.strptime(data['lastPeriodStart'], '%Y-%m-%d').date()
    if 'averageCycleLength' in data:
        cycle.average_cycle_length = int(data['averageCycleLength'])
    if 'periodLength' in data:
        cycle.period_length = int(data['periodLength'])

    db.session.commit()
    return jsonify(cycle.to_dict())

# ── Period days routes ────────────────────────────────────────────────────────

@app.route('/api/cycle/period-days', methods=['POST'])
@token_required
def add_period_day(current_user):
    date_str = request.get_json().get('date')
    if not date_str:
        return jsonify({'error': 'date required'}), 400
    day_date = datetime.strptime(date_str, '%Y-%m-%d').date()
    existing = PeriodDay.query.filter_by(user_id=current_user.id, date=day_date).first()
    if not existing:
        db.session.add(PeriodDay(user_id=current_user.id, date=day_date))
        db.session.commit()
    return jsonify({'date': date_str}), 201


@app.route('/api/cycle/period-days/<date_str>', methods=['DELETE'])
@token_required
def remove_period_day(current_user, date_str):
    day_date = datetime.strptime(date_str, '%Y-%m-%d').date()
    PeriodDay.query.filter_by(user_id=current_user.id, date=day_date).delete()
    db.session.commit()
    return jsonify({'message': 'Deleted'}), 200

# ── Symptoms routes ───────────────────────────────────────────────────────────

@app.route('/api/symptoms', methods=['GET'])
@token_required
def get_symptoms(current_user):
    symptoms = Symptom.query.filter_by(user_id=current_user.id).order_by(Symptom.date.desc()).all()
    return jsonify([s.to_dict() for s in symptoms])


@app.route('/api/symptoms', methods=['POST'])
@token_required
def add_symptom(current_user):
    data = request.get_json()
    date_str = data.get('date', date.today().isoformat())
    symptom = Symptom(
        user_id=current_user.id,
        date=datetime.strptime(date_str, '%Y-%m-%d').date(),
        symptoms=data.get('symptoms', []),
        notes=data.get('notes', '')
    )
    db.session.add(symptom)
    db.session.commit()
    return jsonify(symptom.to_dict()), 201


@app.route('/api/symptoms/<int:symptom_id>', methods=['DELETE'])
@token_required
def delete_symptom(current_user, symptom_id):
    symptom = Symptom.query.filter_by(id=symptom_id, user_id=current_user.id).first_or_404()
    db.session.delete(symptom)
    db.session.commit()
    return jsonify({'message': 'Deleted'}), 200

# ── Analytics route ───────────────────────────────────────────────────────────

@app.route('/api/analytics', methods=['GET'])
@token_required
def get_analytics(current_user):
    # Symptom frequency from DB
    symptoms_list = Symptom.query.filter_by(user_id=current_user.id).all()
    freq = {}
    for s in symptoms_list:
        for name in s.symptoms:
            freq[name] = freq.get(name, 0) + 1
    symptom_frequency = [{'name': k, 'count': v} for k, v in freq.items()]

    # Cycle lengths from period days (group by month)
    period_days = sorted([p.date for p in current_user.period_days])
    cycle_lengths = []
    if len(period_days) >= 2:
        for i in range(1, len(period_days)):
            diff = (period_days[i] - period_days[i - 1]).days
            if 20 <= diff <= 45:  # valid cycle range
                cycle_lengths.append({
                    'month': period_days[i].strftime('%b'),
                    'length': diff
                })

    return jsonify({
        'cycleLengths': cycle_lengths,
        'symptomFrequency': symptom_frequency
    })

# ── Init DB ───────────────────────────────────────────────────────────────────

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        print("✅ Database tables created.")
    app.run(debug=True, port=5000)
