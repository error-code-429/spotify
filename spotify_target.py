import pandas as pd
import matplotlib.pyplot as plt
import sklearn as sk

# --- Step 1: Load dataset ---
df = pd.read_csv(r"D:\spotify_dataset\dataset-of-00s.csv")

# --- Step 2: Define correct features ---
features = ['danceability','energy','loudness','mode','speechiness',
            'acousticness','instrumentalness','liveness','valence','tempo',
            'duration_ms','time_signature','chorus_hit','sections']

# --- Step 3: Scale features ---
scaler = sk.preprocessing.StandardScaler()
X = scaler.fit_transform(df[features])

# --- Step 4: Take user input from terminal ---
print("Enter your preferences for the following features:")
user_input = []
for feature in features:
    while True:
        try:
            val = float(input(f"{feature}: "))
            user_input.append(val)
            break
        except ValueError:
            print("Please enter a valid number.")
            
user_scaled = scaler.transform([user_input])

# --- Step 5: Compute similarity and get top 5 recommendations ---
sim = sk.metrics.pairwise.cosine_similarity(user_scaled, X)
top_indices = sim[0].argsort()[-10:][::-1]

# --- Step 6: Print recommended songs ---
print("\nTop 5 Recommended Songs:")
print(df.iloc[top_indices][['track','artist','target']])

# --- Step 7: PCA 2D plot with target coloring ---
pca = sk.decomposition.PCA(n_components=2)
X_2d = pca.fit_transform(X)
user_2d = pca.transform(user_scaled)

# Color map based on target
colors = df['target'].map({0: 'green', 1: 'orange'})  # 0 = Not Hit, 1 = Hit

plt.figure(figsize=(10,6))
plt.scatter(X_2d[:,0], X_2d[:,1], alpha=0.3, c=colors, label="Songs by Target")
plt.scatter(X_2d[top_indices,0], X_2d[top_indices,1], color='red', s=80, label="Recommended Songs")
plt.scatter(user_2d[:,0], user_2d[:,1], color='blue', s=100, marker='X', label="User Input")
plt.title("Song Similarity (PCA 2D Projection) with Target")
plt.xlabel("PC1")
plt.ylabel("PC2")

# Custom legend for target
import matplotlib.patches as mpatches
hit_patch = mpatches.Patch(color='orange', label='Hit Song (target=1)')
not_hit_patch = mpatches.Patch(color='green', label='Not Hit (target=0)')
plt.legend(handles=[hit_patch, not_hit_patch, 
                    plt.Line2D([0],[0], marker='o', color='red', label='Recommended', linestyle=''),
                    plt.Line2D([0],[0], marker='X', color='blue', label='User Input', linestyle='')])
plt.show()

# --- Step 8: Target distribution of recommended songs ---
recommended_targets = df.iloc[top_indices]['target'].value_counts()
plt.figure(figsize=(6,4))
recommended_targets.plot(kind='bar', color=['green','orange'])
plt.title("Target Distribution of Recommended Songs")
plt.xlabel("Target (0 = Not Hit, 1 = Hit)")
plt.ylabel("Count")
plt.xticks(rotation=0)
plt.show()
