
import pandas as pd
import joblib
from pathlib import Path
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

DATA_PATH = Path("data/heart.csv")
MODEL_DIR = Path("models")
MODEL_DIR.mkdir(exist_ok=True)

def train():
    df = pd.read_csv(DATA_PATH)

    X = df.drop("target", axis=1)
    y = df["target"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    model = RandomForestClassifier(
        n_estimators=400,
        max_depth=10,
        min_samples_split=4,
        random_state=42
    )

    model.fit(X_train, y_train)

    joblib.dump(model, MODEL_DIR / "heart_model.pkl")
    print("✅ Heart disease model trained and saved")

if __name__ == "__main__":
    train()
