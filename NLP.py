from flask import Flask, request, jsonify
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

app = Flask(__name__)

# Load the pre-trained tokenizer and model
tokenizer = AutoTokenizer.from_pretrained("transformer3/H1-keywordextractor")
model = AutoModelForSeq2SeqLM.from_pretrained("transformer3/H1-keywordextractor")

@app.route('/extract_keywords', methods=['POST'])
def extract_keywords():
    # Get the text from the POST request
    text = request.json.get('text')

    # Preprocess the text using the tokenizer
    input_ids = tokenizer(text, return_tensors="pt")

    # Generate keywords using the model
    output = model.generate(**input_ids, max_length=200)

    # Decode the generated tokens back to text
    keywords = tokenizer.batch_decode(output, skip_special_tokens=True)[0]

    # Return the extracted keywords as JSON response
    return jsonify({"keywords": keywords})

if __name__ == '__main__':
    app.run(debug=True)