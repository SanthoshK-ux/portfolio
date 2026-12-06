/* Interactive ML pipeline step inspector. */
// ML stages, theme, progress, contact form
var st=[["Machine learning","Foundational regression and classification with clear evaluation."],["NLP and text processing","Tokenization, stop-word removal, TF-IDF vectorization and text normalization."],["Semantic text matching","Sentence-transformer embeddings and cosine similarity between documents."],["Data preprocessing","Feature preparation, missing values and encoding with Python and Power Query."],["Model evaluation","Precision, recall, F1 and accuracy to check that a model behaves."],["AI APIs and Python utilities","Pretrained AI endpoints wrapped into practical software tools."]];
var tb=document.getElementById('tb');
st.forEach(function(x,i){var b=document.createElement('button');b.type='button';b.className='btn'+(i?'':' on');b.textContent=x[0];b.onclick=function(){[].forEach.call(tb.children,function(c){c.classList.remove('on')});b.classList.add('on');document.getElementById('tt').textContent=x[0];document.getElementById('td').textContent=x[1]};tb.appendChild(b)});
tb.firstChild.click();
