import { Option } from "@mui/joy";

export default function Article({ article }) {
  return (
    <Option value={article.article_id}>
      {article.article_description}
    </Option>
  );
}
