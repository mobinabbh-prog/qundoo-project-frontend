import { useState, useRef } from "react";

import { FiUser, FiPhone, FiTag, FiMessageSquare } from "react-icons/fi";

import { send_request_form } from "../../services/request_forms​";

import "./Contact_us.css";

import Navbar from "../../component/Header/Navbar/Navbar";
import Footer from "../../component/Footer/Footer";
import Input_form from "./Input_form/Input_form";

function Contact_us() {
  const [form_data, set_form_data] = useState({
    Name: "",
    phoneNumber: "",
    subject: "",
    text: "",
  });

  // خطاهای اعتبارسنجی فیلدها
  const [errors, set_errors] = useState({});

  // وضعیت ارسال فرم
  const [status, set_status] = useState("idle");

  // متن پیام نهایی
  const [message, set_message] = useState("");

  // جلوگیری از ارسال چندباره
  const isSubmitting = useRef(false);

  // تغییر اطلاعات فیلدها
  const handleChange = (e) => {
    const { name, value } = e.target;

    set_form_data((prev) => ({
      ...prev,
      [name]: value,
    }));

    // اعتبارسنجی مجدد فیلدهایی که قبلاً خطا داشته‌اند
    set_errors((prev) => ({
      ...prev,
      [name]: prev[name] !== undefined ? validate_field(name, value) : "",
    }));

    // پاک کردن پیام قبلی پس از تغییر اطلاعات
    set_status("idle");
    set_message("");
  };

  // تبدیل شماره تلفن به فرمت استاندارد
  const normalize_phone = (phone) => {
    return phone
      .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
      .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))
      .replace(/[\s-]/g, "");
  };

  // تبدیل اعداد فارسی و عربی به انگلیسی
  const normalize_digits = (value) => {
    return value
      .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
      .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));
  };

  // بررسی وجود حداقل یک حرف در متن
  const has_letter = (value) => {
    return /\p{L}/u.test(value);
  };

  // اعتبارسنجی هر فیلد
  const validate_field = (name, value) => {
    const clean_value = value.trim();

    if (!clean_value) {
      return "این فیلد الزامی است";
    }

    switch (name) {
      case "Name":
        if (clean_value.length < 3) {
          return "نام باید حداقل ۳ کاراکتر باشد";
        }

        if (!/^[\p{L}\s\u200c-]+$/u.test(clean_value)) {
          return "نام فقط می‌تواند شامل حروف، فاصله و نیم‌فاصله باشد";
        }
        break;

      case "phoneNumber": {
        const phone = normalize_phone(clean_value);

        if (!/^09\d{9}$/.test(phone)) {
          return "شماره تماس باید ۱۱ رقم باشد و با 09 شروع شود";
        }
        break;
      }

      case "subject": {
        const normalized_subject = normalize_digits(clean_value).replace(
          /\s+/g,
          " ",
        );

        if (normalized_subject.length < 3) {
          return "موضوع پیام باید حداقل ۳ کاراکتر باشد";
        }

        if (!has_letter(normalized_subject)) {
          return "موضوع پیام باید حداقل شامل یک حرف باشد";
        }
        break;
      }

      case "text": {
        const normalized_text = normalize_digits(clean_value).replace(
          /\s+/g,
          " ",
        );

        if (normalized_text.length < 10) {
          return "متن پیام باید حداقل ۱۰ کاراکتر باشد";
        }

        if (!has_letter(normalized_text)) {
          return "متن پیام باید شامل متن و حروف باشد";
        }
        break;
      }

      default:
        break;
    }

    return "";
  };

  // اعتبارسنجی تمام فیلدهای فرم
  const validate_form = () => {
    const new_errors = {};

    Object.keys(form_data).forEach((name) => {
      const error = validate_field(name, form_data[name]);

      if (error) {
        new_errors[name] = error;
      }
    });

    set_errors(new_errors);

    return Object.keys(new_errors).length === 0;
  };

  // ارسال فرم
  const handle_send = async (e) => {
    e.preventDefault();

    // جلوگیری از درخواست تکراری
    if (isSubmitting.current) {
      return;
    }

    // بررسی اعتبار تمام فیلدها
    if (!validate_form()) {
      set_status("idle");
      set_message("");
      return;
    }

    // فعال کردن قفل ارسال
    isSubmitting.current = true;

    set_status("loading");
    set_message("در حال ارسال پیام شما...");

    try {
      // آماده‌سازی اطلاعات برای ارسال به بک‌اند
      const request_data = {
        ...form_data,
        phoneNumber: normalize_phone(form_data.phoneNumber),
      };

      const response = await send_request_form(request_data);

      console.log("پاسخ سرور:", response);

      // بررسی موفقیت واقعی عملیات در بک‌اند
      if (response?.isSuccess === true) {
        set_status("success");
        set_message("پیام شما با موفقیت ارسال شد");

        // پاک کردن اطلاعات فقط در صورت موفقیت
        set_form_data({
          Name: "",
          phoneNumber: "",
          subject: "",
          text: "",
        });

        set_errors({});
      } else {
        set_status("error");

        set_message(
          response?.error?.message ||
            "ارسال پیام انجام نشد. لطفاً دوباره تلاش کنید.",
        );
      }
    } catch (error) {
      console.error("خطا در ارسال فرم:", error);

      set_status("error");

      set_message(
        "ارتباط با سرور برقرار نشد. لطفاً اتصال اینترنت خود را بررسی و دوباره تلاش کنید.",
      );
    } finally {
      // آزاد کردن قفل پس از پایان درخواست
      isSubmitting.current = false;
    }
  };

  return (
    <section id="contact_us_section">
      <Navbar varient="standalone" />

      <div id="contact_title">
        <h2>تماس با ما</h2>
      </div>

      <div id="contact_form">
        <h3 id="form_title">فرم تماس با ما</h3>

        <form id="massege_form" onSubmit={handle_send}>
          <Input_form
            icon={<FiUser />}
            name="Name"
            placeholder="نام و نام خانوادگی"
            value={form_data.Name}
            onChange={handleChange}
            error={errors.Name}
            disabled={status === "loading"}
          />

          <Input_form
            icon={<FiPhone />}
            name="phoneNumber"
            placeholder="شماره تماس"
            value={form_data.phoneNumber}
            onChange={handleChange}
            error={errors.phoneNumber}
            disabled={status === "loading"}
          />

          <Input_form
            icon={<FiTag />}
            name="subject"
            placeholder="موضوع پیام"
            value={form_data.subject}
            onChange={handleChange}
            error={errors.subject}
            disabled={status === "loading"}
          />

          <Input_form
            icon={<FiMessageSquare size={24} />}
            name="text"
            placeholder="متن پیام"
            value={form_data.text}
            onChange={handleChange}
            varient="text_input"
            error={errors.text}
            disabled={status === "loading"}
          />

          {/* پیام وضعیت ارسال */}
          {message && (
            <div
              className={`form-message ${status}`}
              role={status === "error" ? "alert" : "status"}
              aria-live="polite"
            >
              {status === "loading" && (
                <span className="loading-spinner"></span>
              )}

              {status === "success" && <span>✓</span>}

              {status === "error" && <span>!</span>}

              <span>{message}</span>
            </div>
          )}

          <button
            className="send_button"
            type="submit"
            disabled={status === "loading"}
          >
            {status === "loading" ? "در حال ارسال..." : "ارسال"}
          </button>
        </form>
      </div>

      <div id="contact_map">
        <h3>آدرس ما:</h3>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3469.995522560221!2d52.5875669594486!3d29.5747335752665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjnCsDM0JzI5LjAiTiA1MsKwMzUnMDYuMCJF!5e0!3m2!1sfa!2s!4v1797528142980!5m2!1sfa!2s"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          title="موقعیت قندوو روی نقشه"
        />
      </div>

      <Footer />
    </section>
  );
}

export default Contact_us;
