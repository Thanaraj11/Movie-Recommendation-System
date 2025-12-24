# app.py - MINIMAL WORKING VERSION
from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

# Create Flask app
app = Flask(__name__)
CORS(app)

# Load your data
try:
    movies = pickle.load(open('movies.pkl', 'rb'))
    similarity = pickle.load(open('similarity.pkl', 'rb'))
except:
    print("Warning: Could not load pickle files")

# Simple recommend function (replace with your actual logic)
def recommend(movie):
    # This is a placeholder - replace with your actual logic
    return ["Movie 1", "Movie 2", "Movie 3", "Movie 4", "Movie 5"]

@app.route('/recommend', methods=['POST'])
def recommend_movie():
    data = request.get_json()
    movie_name = data.get('movie', '')
    
    if not movie_name:
        return jsonify({"error": "No movie provided"}), 400
    
    recommendations = recommend(movie_name)
    return jsonify({"recommendations": recommendations})

@app.route('/')
def home():
    return jsonify({"message": "Movie Recommendation API is running"})

@app.route('/test')
def test():
    return jsonify({"status": "ok", "message": "API is working"})

if __name__ == '__main__':
    print("Starting Flask server...")
    app.run(debug=True, port=5000)