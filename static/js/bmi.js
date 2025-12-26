const form = document.querySelector('form');
form.addEventListener('submit', function (e){
       e.preventDefault();
      const height = parseInt(document.querySelector('#Height').value);
      console.log(height);
      const weight = parseInt(document.querySelector('#weight').value);
      console.log(weight);
       const results =  document.querySelector('#results');
       console.log(results);
       if (height == '' || height < 0 || isNaN(height))
       {
              results.innerHTML = `Please give a valid height ${height}`;
       }
      else if (weight == '' || weight < 0 || isNaN(weight))
       {
              results.innerHTML = `Please give a valid weight ${weight}`;
       }
       else 
       {
              const bmi = (weight / ((height * height) / 10000)).toFixed(2);
              // results.innerHTML = `<span>${bmi}</span>`;
              if (bmi < 18.6){
                     results.innerHTML = `under weight ${bmi}`;
              }
             else if (bmi >= 18.6 && results <= 24.9){
                     results.innerHTML = `normal weight ${bmi}`;
              }
              if (bmi > 24.9){
                     results.innerHTML = `over weight ${bmi}`;
              }
       }


})







// const form = document.querySelector('form');
// form.addEventListener ('submit', function(e) {
//     e.preventDefault();
//    const height = parseInt(document.querySelector('#height').value);
//    const weight = parseInt(document.querySelector('#weight').value);
//    const answer = document.querySelector('#results');
//    if (height === '' || height < 0 || isNaN(height)){
//     answer.innerHTML = "please enter valid height" $(height);
//    }
//     else if (weight === '' || weight < 0 || isNaN(weight)){
//     answer.innerHTML = "please enter valid weight" $(weight)";
//    }
//    else {
//           const bmi = (weight / (height*height)/10000)).tofixed(2);
//           answer.innerHTML = "<spam>$(bmi)</spam>";
//    }

// }); 
