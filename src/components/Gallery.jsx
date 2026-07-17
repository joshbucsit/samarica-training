function Gallery() {
  return (
    <section className="py-24 bg-surface" id="gallery">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <h2 className="font-headline-lg text-headline-lg text-primary mb-12">Program Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 h-[600px]">
          <div className="col-span-2 row-span-2 overflow-hidden rounded-lg group">
            <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="A close-up of a modern digital anemometer and weather station" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBY8hbvTsnVoyqkOmzPOTOXNKe1UE3kqK2u7eWyD6h5zN3nhmSxuC1Yhy6G6jDifvkYLwyWzWQAQibTmpjwXLym8VjC4IpEYfvMLM1QJKAjFomVN7SvjofdiBVo2upW5w-9YHqgBZiiZjKoDuTMRRpM80_XuLHM-2qt-uhr0oVAeaILR74f5To-VAa4v8rV8xvOlHzsoM1dlY2KUHXN_1ZFa1t7fmjzcYfDZMjkWr-7wGRT99cNMfIS"/>
          </div>
          <div className="overflow-hidden rounded-lg group">
            <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="Practitioners standing in a circle around a weather instrument" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj1x6BoXYkIxYbhqR48SH5yTEZVCW1yx2c2lM6s6wu-c0AYyk84D-RijwdWimq1VmcdQD3XpVK84CKQ4AaafcrI9Lbu-Woc5vKEfZGdjtwNr45jW-HovUKfvzldVQxHPUvsWdjWh54CHLWUKrwSRca_smzxdKF1nW93_C-zS72ICaVZ8XX3SejPedVPEDekz6I_0orqBHaINMEA_m6Yw1o-U0D-ZSVAYovvbtXUqqjp-Hi2FAXYP0g"/>
          </div>
          <div className="overflow-hidden rounded-lg group">
            <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="A macro shot of a complex weather satellite map displayed on a tablet" src="https://lh3.googleusercontent.com/aida-public/AB6AXuChA6KA_1bPJUaZzDZGEBBMW-q5IeLkozHRFvPqh8o8zLRDPO0ZN_QyiCzKHKiBIUBQrPOdwpB_9aTAUlK_WSE_cR7APAV7dLwHf7I1OmigN6uBIOKEO3whrhatdZSoJa-l53zWzuwDzze2O5B67YAXfcwVjodwyjcwF55c_fA1tDeA5TKJ8zbBjtwjHk1xYOa8OFlgBS3DsoKZVDUHOsVhAsS9cjKIIpuM0xfgBvzyuV6paS8YDqCr"/>
          </div>
          <div className="col-span-2 overflow-hidden rounded-lg group">
            <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="Breathtaking sunset view from a weather observatory with altocumulus clouds" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCko8dlRqgMmhNRMKHxRnTcJ_PQPwNvvCxVoqpDOp5p9DLCPCwtRBgsBmWo5uilM2SpGPNKO69lsr6D1nTZKLCiLO8dSmY7OVgY6B2KQRrG-Vo7ioOcValQac2m0MbTaNiF9tQ_yO1xOPhs-aUB9TjvcNNypKbtm1H5QepoaWOZM1wZ5KrY98lveHFcrRHBqfytszosOY74_47EOFRTiynEFdw-2eS5CTC4THskfaW61I8DjbNklAT3"/>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery
