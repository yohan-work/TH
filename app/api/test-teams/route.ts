import { NextResponse } from "next/server";

export async function GET() {
  try {
    const webhookUrl = process.env.TEAMS_WEBHOOK_URL;

    if (!webhookUrl) {
      throw new Error("Teams Webhook URL이 설정되지 않았습니다.");
    }

    const message = {
      type: "message",
      attachments: [
        {
          contentType: "application/vnd.microsoft.card.adaptive",
          content: {
            $schema: "http://adaptivecards.io/schemas/adaptive-card.json",
            type: "AdaptiveCard",
            version: "1.2",
            body: [
              {
                type: "TextBlock",
                size: "Large",
                weight: "Bolder",
                text: "테스트 메시지",
              },
              {
                type: "TextBlock",
                text: `테스트 시간: ${new Date().toLocaleString()}`,
                wrap: true,
              },
            ],
          },
        },
      ],
    };

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(message),
    });

    if (!response.ok) {
      throw new Error("Teams Webhook 전송 실패");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Teams Webhook Error:", error);
    return NextResponse.json({ error: "알림 전송 실패" }, { status: 500 });
  }
}
