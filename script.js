function show(id,btn){['home','lesson','maker','exam','resources','books'].forEach(x=>document.getElementById(x).style.display=x===id?'block':'none');document.querySelectorAll('nav button').forEach(b=>b.classList.remove('active'));if(btn)btn.classList.add('active');window.scrollTo(0,0)}
var grades=[1,2,3,4,5,6,7,8,9];
var subjects=["English","Kiswahili","Mathematics","Integrated Science","Science and Technology","Social Studies","CRE","IRE","Agriculture","Pre-Technical Studies","Creative Arts and Sports","Health Education","Business Studies","Computer Science"];
window.onload=function(){
var gOpt=""; for(var i=0;i<grades.length;i++){gOpt+='<option value="'+grades[i]+'">Grade '+grades[i]+'</option>';}
var sOpt=""; for(var j=0;j<subjects.length;j++){sOpt+='<option>'+subjects[j]+'</option>';}
['grade','lGrade','eGrade'].forEach(function(id){var e=document.getElementById(id); if(e) e.innerHTML=gOpt;});
['subject','lSubject','eSubject'].forEach(function(id){var e=document.getElementById(id); if(e) e.innerHTML=sOpt;});
loadData();
if(localStorage.getItem('cbe_paid')==='yes'){var c=document.getElementById('payCard'); if(c) c.style.display='none';}
};
async function loadData(){
try{
var r=await fetch('data/resources.json'); var res=await r.json();
document.getElementById('resourceList').innerHTML=res.map(x=>'<p><b>'+x.title+'</b> - Grade '+x.grade+' <a href="'+x.link+'" target="_blank">Open</a></p>').join('');
var b=await fetch('data/subjects.json'); var books=await b.json();
document.getElementById('bookList').innerHTML=books.map(x=>'<p><b>'+x.subject+'</b> Grade '+x.grade+' - '+x.book+'</p>').join('');
}catch(e){}
}
function printBtn(){return '<button class="btn btn2" onclick="window.print()">Print / Save as PDF</button><button class="btn" style="background:#25D366" onclick="shareWhatsApp()">Share on WhatsApp</button>'}
function generateLesson(){
var school=document.getElementById('lSchool').value||"School";
var teacher=document.getElementById('lTeacher').value||"Teacher";
var grade=document.getElementById('lGrade').value, subj=document.getElementById('lSubject').value, topic=document.getElementById('lTopic').value||subj;
var time=document.getElementById('lTime').value;
var html='<div class="card"><h2>LESSON PLAN - '+subj.toUpperCase()+' - GRADE '+grade+'</h2><p><b>School:</b> '+school+' | <b>Teacher:</b> '+teacher+' | <b>Duration:</b> '+time+'<br><b>Topic:</b> '+topic+'</p><h3>Lesson Learning Outcomes (3)</h3><p><b>1. Knowledge Based:</b> Learner should explain '+topic+' correctly.<br><b>2. Skill Based:</b> Learner should demonstrate / apply '+topic+' in practical activities.<br><b>3. Attitude Based:</b> Learner should appreciate / value '+topic+' in daily life.</p><h3>Learning Experiences (4) - Linked to Knowledge and Skill Only</h3><p><b>1.</b> Learners discuss / brainstorm on '+topic+' in pairs. (Knowledge)<br><b>2.</b> Learners observe / examine real examples / charts on '+topic+'. (Knowledge + Skill)<br><b>3.</b> Learners in groups carry out practical activity / draw / solve on '+topic+'. (Skill)<br><b>4.</b> Learners present group work, peer-assess and answer questions. (Skill)</p><p><b>Introduction (5 min):</b> Teacher asks what learners know about '+topic+'.<br><b>Conclusion (5 min):</b> Learners summarize. Oral questions. Homework.<br><b>Resources:</b> Course book, charts, real objects<br><b>Assessment:</b> Observation, oral, written, rubric. Attitude observed.</p>'+printBtn()+'</div>';
document.getElementById('lessonOutput').innerHTML=html;
document.getElementById('lessonOutput').scrollIntoView({behavior:'smooth'});
}
var strands={English:["Listening and Speaking","Reading","Grammar","Writing","Comprehension"],Kiswahili:["Kusikiliza","Kusoma","Sarufi","Kuandika"],Mathematics:["Numbers","Measurement","Geometry","Algebra","Data"],default:["Introduction","Core Concepts","Practical Activities","Assessment","Revision"]};
function generate(){
var g=document.getElementById('grade').value,s=document.getElementById('subject').value,t=document.getElementById('term').value;
var school=document.getElementById('school').value||"School",teacher=document.getElementById('teacher').value||"Teacher";
var topics=strands[s]||strands.default;
var html='<div class="card"><h2>SCHEME OF WORK - '+s+' - Grade '+g+' - '+t+'</h2><p><b>School:</b> '+school+' | <b>Teacher:</b> '+teacher+'</p><table><tr><th>Wk</th><th>Strand / Topic</th><th>Lesson Learning Outcomes (3)</th><th>Learning Experiences (4)</th><th>Resources</th><th>Assessment</th></tr>';
for(var i=1;i<=13;i++){
var topic=topics[(i-1)%topics.length];
html+='<tr><td>'+i+'</td><td>'+topic+' - Lesson '+i+'</td><td><b>1. Knowledge:</b> Explain '+topic+'.<br><b>2. Skill:</b> Demonstrate / apply '+topic+'.<br><b>3. Attitude:</b> Appreciate / value '+topic+'.</td><td><b>1.</b> Discuss / brainstorm (Knowledge)<br><b>2.</b> Observe real examples / charts (Knowledge + Skill)<br><b>3.</b> Group practical / draw / solve (Skill)<br><b>4.</b> Present, peer-assess, answer Qs (Skill)</td><td>Course book, charts, real objects</td><td>Observation, oral, written, rubric. Attitude observed.</td></tr>';
}
html+='</table>'+printBtn()+'<p><i>Based on KICD CBE: Outcomes = Knowledge, Skill, Attitude. Experiences = 4, linked to Knowledge and Skill only.</i></p></div>';
document.getElementById('output').innerHTML=html;
document.getElementById('output').scrollIntoView({behavior:'smooth'});
}
function generateExam(){
var g=document.getElementById('eGrade').value,s=document.getElementById('eSubject').value,t=document.getElementById('eTerm').value;
var school=document.getElementById('eSchool').value||"School";
var num=document.getElementById('eNum').value.includes("10")?10:document.getElementById('eNum').value.includes("20")?20:30;
var questions=["What is the main idea of this topic?","Define the term as taught in class.","Give TWO examples.","Explain why this is important in real life.","Draw and label.","Solve the problem given.","List THREE factors.","Compare and contrast.","What would happen if...?","Write a short paragraph."];
var html='<div class="card"><h2>'+school.toUpperCase()+' - '+s.toUpperCase()+' EXAM - GRADE '+g+' - '+t+'</h2><p><b>Name:</b> ___________ <b>Class:</b> Grade '+g+' <b>Time:</b> 1 Hour</p><p><b>Instructions:</b> Answer ALL questions.</p>';
for(var i=1;i<=num;i++){html+='<p><b>'+i+'.</b> '+questions[(i-1)%questions.length]+' [2 marks]<br>_________________________________________________________________</p>';}
html+='<h3>MARKING SCHEME (For Teacher Only)</h3>';
for(var i=1;i<=num;i++){html+='<p><b>'+i+'.</b> Correct answer as per course book. 1 mark attempt, 1 mark correct. [2 marks]</p>';}
html+=printBtn()+'</div>';
document.getElementById('examOutput').innerHTML=html;
document.getElementById('examOutput').scrollIntoView({behavior:'smooth'});
}
function shareWhatsApp(){var txt="Mwalimu! Lesson Plans, Schemes and Exams Grade 1-9! Only 100/= per term! CBE HUB KENYA: "+window.location.href; window.open("https://wa.me/?text="+encodeURIComponent(txt),"_blank")}
function requestPayment(){
var phone=document.getElementById('teacherPhone').value.trim();
if(!phone || phone.length < 10){alert("Enter your correct M-Pesa number e.g. 0712345678"); return;}
var txt="NEW PAYMENT REQUEST - CBE HUB! Teacher Phone: "+phone+" Amount: 100/= Please PUSH payment request from Till App to this number now.";
window.open("https://wa.me/254712378189?text="+encodeURIComponent(txt),"_blank");
document.getElementById('payMsg').innerText="Request sent to Mwalimu Loyd! Check your phone in 10 seconds - you will get M-Pesa pop-up to enter PIN. After paying, enter Unlock Code below.";
}
function unlockSite(){
var code=document.getElementById('unlockCode').value.trim().toUpperCase();
if(code==="CBE100" || code==="CBE-TERM1" || code==="LOY100"){
localStorage.setItem('cbe_paid','yes');
document.getElementById('payMsg').innerText="UNLOCKED! Welcome!";
document.getElementById('payCard').style.display='none';
alert("UNLOCKED! Full access!");
} else {
document.getElementById('payMsg').innerText="Wrong Unlock Code. Click Send Me Payment Request first, pay, then enter code we send you.";
}
}