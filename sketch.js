//------------Synonym finder with word2vec----------

//word2vec is a model used to predict similarities between words
// has words in a database ton find similar words or complete senetences
// ways- synonym finder, word analogy, word simialrity finder etc.
//realtime usages- text classification, sentiment analysis, text summarization, relationship finder between words, text generation, text translator, etc.
//first we get all the but and all the input values in a var along with <p> tag. Then we click on each of the 3 but and we use mousePressed. on each of the  mousePressed we create an arrow fun . Inside that we get the input values and use the inbuilt fun (such as nearest,average,difference,etc) different fun are doing diff things, one is used for simialr, one is used for phrases, one is used to find related words. And then show the output on the screen
let word2vec;

function setup() {
  noCanvas()
  word2vec=ml5.word2vec("data/wordvecs5000.json" )
  let inputBox=select(".inputBox")
  let inputBox2=select(".inputBox2")
  let inputBoxOG=select(".inputBoxOG")
  let buttonSimi=select(".buttonSimi")
  let inputBox3=select(".inputBox3")
  let inputBox4=select(".inputBox4")
  let inputBox5=select(".inputBox5")
  let similarWords=select(".simiWords")
  let wordInBetween=select(".betweenWord")
  let button1=select(".button1")
  let button2=select(".button2")
  let finalWord=select(".finalWord")
  buttonSimi.mousePressed(() => {
    let word=inputBoxOG.value()
    //use inbuilt nearest function to get the nearest value
    word2vec.nearest(word, (error, result) => {
      let output=""
      if (result){
        for (let i=0; i<result.length; i++ ){
          output+=result[i].word+" <br> "
        }
      }else{
        output="No Word Count"
      }
      similarWords.html(output)
    })
  })
  button1.mousePressed(()=>{
    let word1=inputBox.value()
    let word2=inputBox2.value()
    word2vec.average([word1, word2], 4, (error, average)=> {
      wordInBetween.html(average[0].word)
    })
  button2.mousePressed(()=>{
    let word3=inputBox3.value()
    let word4=inputBox4.value()
    let word5=inputBox5.value()
    word2vec.subtract([word3,word4]).then(difference => word2vec.add([word5, difference[0].word])).then(result => finalWord.html(result[0].word))
  })

    //there is an inbuilt 
  })
}
//first button: we use the inbuilt function "nearest" to find the nearest value, 

function draw() {
  
}