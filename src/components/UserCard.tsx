
import { Button } from '@/components/ui/button';
import { UserPlus, UserCheck } from 'lucide-react';

interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  followers: number;
  isFollowing: boolean;
}

interface UserCardProps {
  user: User;
  onFollow: (userId: string) => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, onFollow }) => {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-accent/50 transition-colors">
      <div className="flex items-center space-x-3 flex-1">
        <img
          src={user.avatar}
          alt={user.displayName}
          className="w-10 h-10 rounded-full"
        />
        <div className="flex-1 min-w-0">
          <p className="font-medium truncate">{user.displayName}</p>
          <p className="text-sm text-muted-foreground truncate">@{user.username}</p>
          <p className="text-xs text-muted-foreground truncate">{user.bio}</p>
          <p className="text-xs text-muted-foreground">{user.followers} followers</p>
        </div>
      </div>
      
      <Button
        variant={user.isFollowing ? "secondary" : "default"}
        size="sm"
        onClick={() => onFollow(user.id)}
        className="ml-2"
      >
        {user.isFollowing ? (
          <>
            <UserCheck className="h-4 w-4 mr-1" />
            Following
          </>
        ) : (
          <>
            <UserPlus className="h-4 w-4 mr-1" />
            Follow
          </>
        )}
      </Button>
    </div>
  );
};

export default UserCard;
