import c from "./NotFoundBlock.module.css";

export const NotFoundBlock = () => {
  return (
    <div className={c.root}>
      <h1>
        <span>🙁</span>
        <br />
        Ничего не найдено{" "}
      </h1>
      <p>К сожалению данная страница отсутсвует в нашем интернет-магазине</p>
    </div>
  );
};
