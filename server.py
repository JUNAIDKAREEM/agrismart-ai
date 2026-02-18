
from flask import Flask, request, jsonify
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

# Allowed extensions check
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/predict', methods=['POST'])
def predict_disease():
    try:
        # Check if the post request has the file part
        if 'file' not in request.files:
            return jsonify({"error": "No file part"}), 400
        
        file = request.files['file']
        
        if file.filename == '':
            return jsonify({"error": "No selected file"}), 400
        
        if file and allowed_file(file.filename):
            # In a real app, save the file securely and run your ML model
            # filename = secure_filename(file.filename)
            # file.save(os.path.join('/tmp', filename))
            
            # Mock successful prediction logic - confidence updated to decimal 0.94
            mock_response = {
                "name": "Leaf Blight",
                "confidence": 0.94,
                "treatment": "Apply copper-based fungicide spray every 7 days. Improve plant spacing for better airflow.",
                "prevention": "Rotate crops annually. Clean all farming tools between use to prevent cross-contamination."
            }
            return jsonify(mock_response), 200
        else:
            return jsonify({"error": "File type not allowed"}), 400

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("AgriSmart Flask Backend starting...")
    print("Accepting PNG, JPG, JPEG via FormData.")
    app.run(debug=True, port=5000)
