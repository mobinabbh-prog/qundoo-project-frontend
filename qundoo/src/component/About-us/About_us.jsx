import "./About_us.css";
import pastry from "../../assets/video/Pastry-Workshop-Video.mp4";

function About_us() {
  return (
    <section id="About_us">
      <div id="About_us_container">
        <div id="About_us_titel">
          <span>قندوو، همراه تمام لحظه‌ها </span>
        </div>
        <div className="About_us_body">
          <div id="About_us_explain_text">
            <p>
                 شرکت ما ادامه‌دهنده یک کسب‌وکار خانوادگی 
                با بیش از ٨٠ سال سابقه در صنعت قنادی 
                است. هدف ما تولید محصولات باکیفیت در
                 بسته‌بندی‌های مختلف و اقتصادی، با تمرکز بر
                  تأمین نیاز بازارهای داخلی و خارجی و حفظ
                   اصالت و رضایت مشتریان است.
            </p>
            
          </div>
          <div id="About_us_vidoe">
            <video controls>
              <source src={pastry} type="video/mp4" />
              مرورگر شما از پخش این ویدئو پشتیبانی نمی‌کند.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About_us;
