from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
from sklearn.neighbors import NearestNeighbors

# --- Step 1: Load dataset ---
songs_df = pd.read_csv(r"D:\spotify_dataset\dataset-of-00s.csv")

# --- Step 2: Define feature columns used for recommendations ---
feature_columns = [
    'danceability', 'energy', 'loudness', 'speechiness',
    'acousticness', 'instrumentalness', 'liveness', 'valence', 'tempo'
]

# --- Step 3: Train KNN model on the dataset ---
knn_model = NearestNeighbors(n_neighbors=5, algorithm='auto')
knn_model.fit(songs_df[feature_columns])

# --- Step 4: Define input schema ---
class SongFeatures(BaseModel):
    danceability: float
    energy: float
    loudness: float
    speechiness: float
    acousticness: float
    instrumentalness: float
    liveness: float
    valence: float
    tempo: float

# --- Step 5: Initialize FastAPI ---
app = FastAPI(title="Spotify Song Recommendation API")

@app.get("/")
def root():
    return {"message": "Spotify Recommender API is running!"}

@app.post("/recommend")
def recommend(features: SongFeatures, n_recs: int = 5):
    """
    Recommend songs based on input features.
    n_recs = number of recommendations (default 5)
    """
    # Convert input into DataFrame
    input_data = pd.DataFrame([features.dict()])

    # Get nearest neighbors
    distances, indices = knn_model.kneighbors(input_data, n_neighbors=n_recs)

    # Fetch recommended songs
    recommendations = songs_df.iloc[indices[0]][["track", "artist"]].to_dict(orient="records")

    return {"recommendations": recommendations}

