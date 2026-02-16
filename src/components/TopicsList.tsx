import { Card, CardHeader, CardTitle } from "./ui/card";

const TopicsList = () => {
  const topics = [
    "Technology",
    "Design Thinking",
    "Crypto",
    "NFT",
    "Personal Growth",
    "Reading",
  ];
  return (
    <Card className="rounded-sm mt-4">
      <CardHeader>
        <CardTitle>Today's Top Trends</CardTitle>
        {/* <CardDescription>
            You can follow these people to see their updates and activities.
          </CardDescription> */}
      </CardHeader>
      <ul className="flex gap-4 flex-wrap px-6">
        {topics.map((topic, index: number) => (
          <li
            key={index}
            className="flex text-center text-gray-700 py-1 px-3 bg-gray-200 rounded-full text-sm cursor-pointer hover:bg-gray-300 shadow "
          >
            {topic}
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default TopicsList;
