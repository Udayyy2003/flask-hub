from flask import Flask,render_template

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("home.html")

@app.route('/pro1')

def pro1():
      return render_template('pro1.html')

@app.route('/pro2')

def pro2():
      return render_template('pro2.html')

@app.route('/pro3')
def pro3():
      return render_template('pro3.html')

@app.route('/pro4')
def pro4():
      return render_template('pro4.html')

@app.route('/pro5')
def pro5():
      return render_template('pro5.html')

@app.route('/pro6')
def pro6():
      return render_template('pro6.html')


if __name__ == "__main__":
    app.run()