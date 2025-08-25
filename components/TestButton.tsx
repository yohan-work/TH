'use client';

export default function TestButton() {
  const handleClick = async () => {
    try {
      const res = await fetch("/api/test-teams");
      const data = await res.json();
      if (data.success) {
        alert("Teams 메시지 전송 성공!");
      } else {
        alert("Teams 메시지 전송 실패");
      }
    } catch (error) {
      alert("오류가 발생했습니다.");
      console.error(error);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
    >
      테스트 메시지 보내기
    </button>
  );
}
