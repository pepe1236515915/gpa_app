import { useState } from "react";
import './index.css';

type Course = { name: string; grade: string; };

const gradePoints: Record<string, number> = {
  "A": 4, "B+": 3.5, "B": 3, "C+": 2.5,
  "C": 2, "D+": 1.5, "D": 1, "F": 0, "W": 0,
};

function GPAApp() {
  const [course, setCourse] = useState("");
  const [grade, setGrade] = useState("A");
  const [courses, setCourses] = useState<Course[]>([]);
  const [gpa, setGpa] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const addCourse = () => {
    if (!course.trim()) return;
    setCourses([...courses, { name: course, grade }]);
    setCourse("");
    setGrade("A");
  };

  const deleteCourse = (index: number) => {
    setCourses(courses.filter((_, i) => i !== index));
    if (gpa !== null) calculateGPA();
  };

  const calculateGPA = () => {
    setIsCalculating(true);
    setTimeout(() => {
      const validCourses = courses.filter(c => c.grade !== "W");
      if (validCourses.length === 0) {
        setGpa(0);
        setIsCalculating(false);
        return;
      }
      const totalPoints = validCourses.reduce(
        (sum, c) => sum + (gradePoints[c.grade] || 0), 0
      );
      setGpa(totalPoints / validCourses.length);
      setIsCalculating(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addCourse();
    }
  };

  const getGPAColor = (gpa: number) => {
    if (gpa >= 3.5) return "gpa-excellent";
    if (gpa >= 3.0) return "gpa-good";
    if (gpa >= 2.5) return "gpa-average";
    if (gpa >= 2.0) return "gpa-below";
    return "gpa-poor";
  };

  const getGPAEmoji = (gpa: number) => {
    if (gpa >= 3.5) return "🎉";
    if (gpa >= 3.0) return "😊";
    if (gpa >= 2.5) return "😐";
    if (gpa >= 2.0) return "😕";
    return "😰";
  };

  const getGradeClass = (grade: string) => {
    return `grade-${grade.replace('+', 'plus')}`;
  };

  const getMotivationalMessage = (gpa: number) => {
    if (gpa >= 3.5) return "🏆 ยอดเยี่ยม! เก่งมาก!";
    if (gpa >= 3.0) return "👏 ดีมาก! เก็บเกี่ยวได้ดี!";
    if (gpa >= 2.0) return "💪 ต้องสู้ต่อไป! คุณทำได้!";
    return "📚 ลุยต่อไป! ยังมีโอกาสปรับปรุง!";
  };

  return (
    <div className="app-container">
      <div className="gpa-calculator">
        {/* Header */}
        <div className="header">
          <div className="header-icon">📚</div>
          <h1 className="header-title">GPA Calculator</h1>
          <p className="header-subtitle">คำนวณเกรดเฉลี่ยของคุณ</p>
        </div>

        {/* Input Section */}
        <div className="input-section">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="ชื่อรายวิชา"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              onKeyPress={handleKeyPress}
              className="course-input"
            />
            <div className="input-icon">✏️</div>
          </div>
          
          <select 
            value={grade} 
            onChange={(e) => setGrade(e.target.value)}
            className="grade-select"
          >
            {Object.keys(gradePoints).map((g) => (
              <option key={g} value={g}>{g} ({gradePoints[g]} คะแนน)</option>
            ))}
          </select>
          
          <button 
            onClick={addCourse}
            disabled={!course.trim()}
            className="add-button"
          >
            ✨ เพิ่มรายวิชา
          </button>
        </div>

        {/* Course List */}
        {courses.length > 0 && (
          <div className="course-list-section">
            <h3 className="course-list-title">
              <span>📝</span>
              รายวิชาทั้งหมด ({courses.length})
            </h3>
            <div className="course-list">
              {courses.map((c, i) => (
                <div key={i} className="course-item">
                  <div className="course-name">{c.name}</div>
                  <div className="course-actions">
                    <span className={`grade-badge ${getGradeClass(c.grade)}`}>
                      {c.grade}
                    </span>
                    <button
                      onClick={() => deleteCourse(i)}
                      className="delete-button"
                      title="ลบรายวิชา"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Calculate Button */}
        {courses.length > 0 && (
          <button 
            onClick={calculateGPA}
            disabled={isCalculating}
            className="calculate-button"
          >
            {isCalculating ? (
              <div className="calculating">
                <div className="spinner"></div>
                กำลังคำนวณ...
              </div>
            ) : (
              "🎯 คำนวณ GPA"
            )}
          </button>
        )}

        {/* GPA Display */}
        {gpa !== null && !isCalculating && (
          <div className="gpa-display">
            <div className="gpa-emoji">{getGPAEmoji(gpa)}</div>
            <div className="gpa-label">เกรดเฉลี่ยของคุณคือ</div>
            <div className={`gpa-value ${getGPAColor(gpa)}`}>
              {gpa.toFixed(2)}
            </div>
            <div className="gpa-info">
              จาก {courses.filter(c => c.grade !== "W").length} รายวิชา
            </div>
            <div className="motivational-message">
              {getMotivationalMessage(gpa)}
            </div>
          </div>
        )}

        {/* Empty State */}
        {courses.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <p>เพิ่มรายวิชาเพื่อเริ่มคำนวณ GPA</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default GPAApp;