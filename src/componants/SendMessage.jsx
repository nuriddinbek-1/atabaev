import axios from "axios";
import { useState } from "react";
import tick from "../assets/tick.gif";
import { useTranslation } from "react-i18next";

function SendMessage() {
  const [t, i18n] = useTranslation();

  const [loading, setLoading] = useState(false);

  const sendForm = (e) => {
    e.preventDefault();
    document.querySelector("#modal").classList.add("modal");
    setTimeout(() => {
      document.querySelector("#modal").classList.remove("modal");
    }, 2500);
    setLoading(true);
    const token = "7445647385:AAG2Cds7gH5PC0fOh6s0x-DoP7tp5zMvKNw";
    const chat_id = 1777311435;
    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const info = document.getElementById("info").value;
    const message = `Ism: ${name} \nPhone: ${phone} \nAdditional info: ${info}`;

    axios({
      url: url,
      method: "POST",
      data: {
        chat_id: chat_id,
        text: message,
      },
    })
      .then(() => {
        document.getElementById("name").value = "";
        document.getElementById("phone").value = "";
        document.getElementById("info").value = "";
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  };

  return (
    <div id="communication" className="mb-10 md:mb-20">
      <div id="modal" className="hidden">
        <div>
          <img src={tick} alt="tick" />
          <p className="pb-5 font-semibold text-4xl">
            {t("sendmessage.modal.title")}
          </p>
          <p className="pb-5 text-2xl">{t("sendmessage.modal.info")}</p>
        </div>
      </div>
      <div className="container">
        <div
          className="flex px-5 md:px-20 py-10 rounded-[30px]"
          style={{
            background:
              'linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url("https://www.cio.com/wp-content/uploads/2023/05/data_analytics_risk_assessment_tracking_trends_graphs_by_ipopba_gettyimages-1150397416_2400x1600-100828857-orig-7.jpg?quality=50&strip=all&w=1024")',
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}>
          <div className="animation-bottom md:flex-1 grow-1">
            <h2 className="sm:w-3/4 text-white text-3xl">
              {t("sendmessage.title")}
            </h2>
            <form action="" className="pt-5 md:pt-10" onSubmit={sendForm}>
              <input
                id="name"
                type="text"
                placeholder={t("sendmessage.form.nameplaceholder")}
                className="bg-slate-300 my-5 px-5 py-2 rounded-[50px] w-full"
                required
              />
              <input
                id="phone"
                type="tel"
                placeholder={t("sendmessage.form.phoneplaceholder")}
                className="bg-slate-300 md:my-5 px-5 py-2 rounded-[50px] w-full"
                required
              />
              <textarea
                name=""
                id="info"
                placeholder={t("sendmessage.form.commentplaceholder")}
                className="bg-slate-300 my-5 px-5 py-2 rounded-[20px] w-full h-[150px]"></textarea>
              <button
                type="submit"
                className="bg-slate-500 px-20 py-2 border-2 border-slate-200 border-solid rounded-[50px] text-white">
                {loading
                  ? `${t("sendmessage.form.sendbtnsendingtext")}`
                  : `${t("sendmessage.form.sendbtntext")}`}
              </button>
            </form>
          </div>
          <div className="md:flex-1"></div>
        </div>
      </div>
    </div>
  );
}

export default SendMessage;
