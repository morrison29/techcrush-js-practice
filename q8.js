function gradeScore(score) {
    if (score > 100) {
        console.log("Invalid score. Please enter a score between 0 and 100.");
    } else if (score >= 70) {
        console.log("Grade: A");
    } else if (score >= 60) {
        console.log("Grade: B");
    } else if (score >= 50) {
        console.log("Grade: C");
    } else if (score >= 40) {
        console.log("Grade: D");
    } else {
        console.log("Grade: F");
    }
}
gradeScore(85);
gradeScore(62);
gradeScore(45);
gradeScore(30);