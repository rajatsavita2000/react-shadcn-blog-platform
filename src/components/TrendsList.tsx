import type { Trend } from "@/types/allTypes";
import { Card, CardHeader, CardTitle } from "./ui/card";

const TrendsList = () => {
  const trends: Trend[] = [
    {
      title: "Be the Person You Are on Vacation",
      author: "Maren Torff",
    },
    {
      title: "Hate NFTs? I have some bad news...",
      author: "Zain Levin",
    },
    {
      title: "The real impact of dark UX patterns",
      author: "Lindsey Curtis",
    },
  ];
  return (
    <Card className="rounded-sm mt-4">
      <CardHeader>
        <CardTitle>Today's Top Trends</CardTitle>
        {/* <CardDescription>
            You can follow these people to see their updates and activities.
          </CardDescription> */}
      </CardHeader>
      <ul className="flex flex-col space-y-4 px-6">
        {trends.map((trend: Trend, index: number) => (
          <li key={index} className="flex flex-col">
            <span className="font-medium">{trend.title}</span>
            <span className="text-sm text-gray-500">{trend.author}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default TrendsList;
