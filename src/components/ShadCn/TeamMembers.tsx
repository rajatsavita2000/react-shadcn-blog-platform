import type { People } from "@/types/allTypes";

// import { ChevronDown } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
// import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
// import {
//   Command,
//   CommandEmpty,
//   CommandGroup,
//   CommandInput,
//   CommandItem,
//   CommandList,
// } from "../ui/command";
// import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

export const FollowedBox = () => {
  // const peopleToFollow: People[] = [
  //   { name: "Alena Gouse", following: false },
  //   { name: "Ruben Bator", following: true },
  //   { name: "Aspen Stanton", following: false },
  //   { name: "Madelyn George", following: false },
  // ];

  const peopleToFollow: People[] = [
    {
      name: "Alena Gouse",
      email: "alena.gouse@example.com",
      following: false,
      avatarUrl: "https://i.pravatar.cc/150?u=AlenaGouse",
    },
    {
      name: "Ruben Bator",
      email: "ruben.bator@example.com",
      following: true,
      avatarUrl: "https://i.pravatar.cc/150?u=RubenBator",
    },
    {
      name: "Aspen Stanton",
      email: "aspen.stanton@example.com",
      following: false,
      avatarUrl: "rajubangayagentelman",
    },
    {
      name: "Madelyn George",
      email: "madelyn.george@example.com",
      following: false,
      avatarUrl: "https://i.pravatar.cc/150?u=MadelynGeorge",
    },
  ];

  return (
    <Card className="rounded-sm">
      <CardHeader>
        <CardTitle>People To Follow</CardTitle>
        <CardDescription>
          You can follow these people to see their updates and activities.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        {peopleToFollow.map((person, index) => (
          <div
            className="flex items-center justify-between space-x-4"
            key={index}
          >
            <div className="flex items-center space-x-4">
              <Avatar className="h-8 w-8">
                <AvatarImage src={person.avatarUrl} alt="Image" />
                <AvatarFallback>
                  {person.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium leading-none">
                  {person.name}
                </p>
                <p className="text-sm text-muted-foreground">{person.email}</p>
              </div>
            </div>
            <Button className="cursor-pointer">
              {person.following ? "Following" : "Follow"}
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

{
  /* <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="ml-auto">
                Owner <ChevronDown className="text-muted-foreground" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="p-0" align="end">
              <Command>
                <CommandInput placeholder="Select new role..." />
                <CommandList>
                  <CommandEmpty>No roles found.</CommandEmpty>
                  <CommandGroup>
                    <CommandItem className="teamaspace-y-1 flex flex-col items-start px-4 py-2">
                      <p>Viewer</p>
                      <p className="text-sm text-muted-foreground">
                        Can view and comment.
                      </p>
                    </CommandItem>
                    <CommandItem className="teamaspace-y-1 flex flex-col items-start px-4 py-2">
                      <p>Developer</p>
                      <p className="text-sm text-muted-foreground">
                        Can view, comment and edit.
                      </p>
                    </CommandItem>
                    <CommandItem className="teamaspace-y-1 flex flex-col items-start px-4 py-2">
                      <p>Billing</p>
                      <p className="text-sm text-muted-foreground">
                        Can view, comment and manage billing.
                      </p>
                    </CommandItem>
                    <CommandItem className="teamaspace-y-1 flex flex-col items-start px-4 py-2">
                      <p>Owner</p>
                      <p className="text-sm text-muted-foreground">
                        Admin-level access to all resources.
                      </p>
                    </CommandItem>
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover> */
}
