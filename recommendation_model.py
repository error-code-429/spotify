import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
import joblib

# --- Step 1: Load dataset ---
df = pd.read_csv(r"D:\spotify_dataset\dataset-of-00s.csv")

# --- Step 2: Check column names (optional, for debugging) ---
# print(df.columns.tolist())

# --- Step 3: Define correct features ---
features = ['danceability','energy','loudness','mode','speechiness',
            'acousticness','instrumentalness','liveness','valence','tempo',
            'duration_ms','time_signature','chorus_hit','sections']
target = 'target'

# --- Step 4: Scale features ---
scaler = StandardScaler()
X = scaler.fit_transform(df[features])
y = df[target]


# --- Step 5: Train/test split ---
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# --- Step 6: Train model ---
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# --- Step 7: Evaluate model ---
score = model.score(X_test, y_test)
print(f"Model accuracy on test set: {score:.2f}")

# --- Step 8: Save model and scaler ---
joblib.dump(model, "spotify_model.joblib")
joblib.dump(scaler, "spotify_scaler.joblib")
print("Model and scaler saved as 'spotify_model.joblib' and 'spotify_scaler.joblib'.")
