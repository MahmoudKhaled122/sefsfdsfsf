var differentQuotes = [
    {
        "authorName" : "mahmoud khalid shabaan" ,
        "quoteOrdering" : "frist quote" ,
        "quoteDescription" : "this is our frist quote"
    },
    {
        "authorName" : "youssef mohamed morsy" ,
        "quoteOrdering" : "second quote" ,
        "quoteDescription" : "this is our second quote"
    },
    {
        "authorName" : "youssef ashraf fathy" ,
        "quoteOrdering" : "third qoute" ,
        "quoteDescription" : "this is our third quote"
    },
    {
        "authorName" : "mohamed mahmoud mohamed",
        "quoteOrdering" : "fourth quote" , 
        "quoteDescription" : "this is our fourth quote"
    },
    {
        "authorName" : "youssef mohamed abdelatif" ,
        "quoteOrdering" : "fifth quote" ,
        "quoteDescription" : "this is our fifth quote"
    },
    {
        "authorName" : "youssef yasser antar" , 
        "quoteOrdering" : "sixth quote" ,
        "quoteDescription" : "this is our sixth quote",
    },
    {
        "authorName" : "youssef mohamed el barwany",
        "quoteOrdering" : "seventh quote",
        "quoteDescription" : "this is our seventh quote",
    },
    {
        "authorName" : "youssef mohamed abd el khalek",
        "quoteOrdering" : "last quote",
        "quoteDescription" : "this is our eight quote"
    }
];
var differentQuotesContainer = document.getElementById("quotesContainer");
// console.log(differentQuotesContainer);
var generationBtn = document.getElementById("generationButton");
// console.log(generationBtn);
generationBtn.addEventListener("click" , function(){
    differentQuotesContainer.style.display = "block";
});
var oldNumber;
function testingQuoteNumberAndGenerationRandomQuote(){
    // console.log(differentQuotes.length);
    var quoteNumber = Math.floor(Math.random() * differentQuotes.length);
    // console.log(quoteNumber);
    while(quoteNumber == oldNumber){
        var quoteNumber = Math.floor(Math.random() * differentQuotes.length);
    }
    oldNumber = quoteNumber;
    // console.log(oldNumber);
    var authName = document.getElementById("authorName");
    // console.log(authName);
    authName.innerHTML = "the author name is : "+differentQuotes[quoteNumber].authorName;
    var quoteOrder = document.getElementById("quoteOrdering");
    // console.log(quoteOrder);
    quoteOrder.innerHTML = "the quote ordering is : "+differentQuotes[quoteNumber].quoteOrdering;
    var quoteDesc = document.getElementById("quoteDescription");
    // console.log(quoteDesc);
    quoteDesc.innerHTML = "the quote description is : "+differentQuotes[quoteNumber].quoteDescription;
}
generationBtn.addEventListener("click" , function(){
    testingQuoteNumberAndGenerationRandomQuote()
})