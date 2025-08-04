differentQuotesContainer = [
    {
        "authorQuoteName" : "mahmoud khalid.",
        "quoteNum" : "one.",
        "quoteDescription": "Believe in yourself.",
    },
    {
        "authorQuoteName" : "youssef abd el khalek.",
        "quoteNum" : "two.",
        "quoteDescription" : "Success is not final, failure is not fatal.",
    },
    {
        "authorQuoteName" : "yossef yasser.",
        "quoteNum" : "three.",
        "quoteDescription" : "Do one thing every day that scares you.",
    },
    {
        "authorQuoteName" : "youssef morsy",
        "quoteNum" : "four.",
        "quoteDesciption": "Stay hungry, stay foolish.",
    },
    {
        "authorQuoteName" : "youssef el barawany.",
        "quoteNum" : "five.",
        "quoteDescription" : "Push yourself, because no one else is going to do it for you",
    },
    {
        "authorQuoteName" : "youssef maghraby.",
        "quoteNum" : "six.",
        "quoteDescription" : "Dream it. Wish it. Do it.",
    },
    {
        "authorQuoteName" : "youssef abd el latif.",
        "quoteNum" : "seven.",
        "quoteDescription" : "Your limitation—it’s only your imagination",
    },
    {
        "authorQuoteName" : "mohamed shehata.",
        "quoteNum" : "eight.",
        "quoteDescription" : "Dream it. Wish it. Do it."
    },
    {
        "authorQuoteName" : "youssef el garam.",
        "quoteNum" : "nine.",
        "quoteDescription" : "Sometimes later becomes never. Do it now.",
    },
    {
        "authorQuoteName" : "bassem mohamed.",
        "quoteNum" : "ten.",
        "quoteDescription": "Great things never come from comfort zones.",
    },
];
// console.log(differentQuotesContainer);
var generationBtn = document.getElementById("generationButton");
// console.log(generationBtn);
var quotesCont = document.getElementById("quotesContainer");
// console.log(quotesCont);
// generationBtn.addEventListener("click" , function(){
//     quotesCont.style.display = "block";
// });
var oldNumber;
// console.log(oldNumber);
function testingQuoteNumberAndThenGenerationRandomQuote(){
    // console.log(differentQuotesContainer.length);
    var quoteNumber = Math.floor(Math.random() * differentQuotesContainer.length);
    // console.log(quoteNumber);
    while(quoteNumber == oldNumber){
        var quoteNumber = Math.floor(Math.random() * differentQuotesContainer.length);
    }
    oldNumber = quoteNumber;
    // console.log(oldNumber);
    var authName = document.getElementById("authorName");
    // console.log(authName);
    authName.innerHTML = "the author name is : \""+differentQuotesContainer[quoteNumber].authorQuoteName+"\"";
    // console.log(authName);
    var quoteNumb = document.getElementById("quoteNumber");
    // console.log(quoteNumb);
    quoteNumb.innerHTML = "the quote number is = \""+differentQuotesContainer[quoteNumber].quoteNum+"\"";
    // console.log(quoteNumb);
    var quoteDesc = document.getElementById("quoteDescription");
    // console.log(quoteDesc);
    quoteDesc.innerHTML = "the quote description is : \""+differentQuotesContainer[quoteNumber].quoteDescription+"\"";
}
generationBtn.addEventListener("click" , function(){
    quotesCont.style.display="block";
    testingQuoteNumberAndThenGenerationRandomQuote();
});