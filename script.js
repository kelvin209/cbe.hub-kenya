function show(id,btn){
  ['home','maker','resources','books'].forEach(x=>{
    document.getElementById(x).style.display = x===id ? 'block' : 'none';
  });
  document.querySelectorAll('nav button').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
}

const strands={
  English:["Listening & Speaking","Reading","Grammar","Writing","Comprehension"],
  Kiswahili:["Kusikiliza na Kuzungumza","Kusoma","Sarufi","Kuandika"],
  Mathematics:["Numbers","Measurement","Geometry","Algebra","Data Handling"],
  "Integrated Science":["Living Things","Matter","Energy","Earth & Space"],
  "Science & Technology":["Living Things","Matter","Energy","Earth & Space"],
  "Social Studies":["People & Environment","Resources","Citizenship","Governance"],
  CRE:["Creation","The Bible","Christian Values","Church"],
  IRE:["Quran","Hadith","Islamic Values","Pillars"],
  Agriculture:["Crop Production","Livestock","Soil","Farm Tools"],
  "Pre-Technical Studies":["Tools","Materials","Drawing","Safety"],
  "Creative Arts & Sports":["Music","Art","Drama","Sports"],
  default:["Introduction","Core Concepts","Practical Activities","Assessment","Revision"]
};

function generate(){
  let g=document.getElementById('grade').value;
  let s=document.getElementById('subject').value;
  let t=document.getElementById('term').value;
  let school=document.getElementById('school').value || "________ School";
  let teacher=document.getElementById('teacher').value || "________";

  let topics=strands[s] || strands.default;

  let html=`<div class="card"><h2>SCHEME OF WORK - ${s} - Grade ${g} - ${t}</h2><p><b>School:</b> ${school} | <b>Teacher:</b> ${teacher}</p><table><tr><th>Wk</th><th>Strand / Sub-Strand</th><th>Learning Outcomes</th><th>Activities</th><th>Resources</th><th>Assessment</th></tr>`;

  for(let i=1;i<=13;i++){
    let topic=topics[(i-1)%topics.length];
    html+=`<tr><td>${i}</td><td>${topic} - Lesson ${i}</td><td>By the end, learner should be able to ${topic.toLowerCase()} as per CBE design.</td><td>Discussion, group work, practical, Q&A</td><td>Course book, charts, digital resources</td><td>Observation, oral Qs, written exercise, rubric</td></tr>`;
  }

  html+=`</table><p><i>Based on KICD CBE Curriculum Design. Edit to fit your school timetable. Competencies: Communication, Critical Thinking, Creativity, Collaboration, Digital Literacy.</i></p></div>`;

  document.getElementById('output').innerHTML=html;
  document.getElementById('output').scrollIntoView({behavior:'smooth'});
}
