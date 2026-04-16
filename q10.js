function summarizeStudent(name, score){
    let grade;
    if (score > 100) {
        grade = "Invalid score. Please enter a score between 0 and 100.";
    } else if (score >= 70) {
        grade = "A";
    } else if (score >= 60) {
        grade = "B";
    }   else if (score >= 50) { 
        grade = "C";
    } else if (score >= 40) {
        grade = "D";
    } else {
        grade = "F";
    }
    console.log(name + " scored " + score + "- Grade: " + grade);
}
summarizeStudent("Amara", 88);
