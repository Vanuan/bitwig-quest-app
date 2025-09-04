import { QuestPage } from "@/src/components/pages";

interface QuestPageProps {
  params: {
    id: string;
  };
}

export default function Quest({ params }: QuestPageProps) {
  return <QuestPage questId={params.id} />;
}
