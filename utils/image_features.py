import cv2
import numpy as np

def extract_image_features(image_path):
    img = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)
    img = cv2.resize(img, (128, 128))

    # Histogram features
    hist = cv2.calcHist([img], [0], None, [64], [0,256])
    hist = cv2.normalize(hist, hist).flatten()

    # Edge features
    edges = cv2.Canny(img, 100, 200)
    edge_density = np.sum(edges > 0) / edges.size

    features = np.hstack([hist, edge_density])
    return features
