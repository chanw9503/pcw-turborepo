import { useState, useEffect } from "react";

declare global {
  interface Window {
    daum: any;
  }
}

export interface DaumPostcodeData {
  zonecode: string; // 우편번호
  roadAddress: string; // 도로명 주소
  jibunAddress: string; // 지번 주소
  address: string;
}

function useSearchAddress() {
  const [result, setResult] = useState<DaumPostcodeData>();

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (window.daum && window.daum.Postcode) return;
    const script = document.createElement("script");
    script.src =
      "//t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";
    script.async = true;

    document.head.append(script);
  }, []);

  const openPostcode = () => {
    if (typeof window !== "undefined" && window.daum && window.daum.Postcode) {
      new window.daum.Postcode({
        oncomplete: function (data: DaumPostcodeData) {
          setResult(data);
        },
      }).open();
    } else {
      console.error(
        "Daum 우편번호 스크립트가 아직 로드되지 않았거나 window 객체가 없습니다."
      );
    }
  };

  const open = () => {
    openPostcode();
  };

  return { result, open };
}

export default useSearchAddress;
