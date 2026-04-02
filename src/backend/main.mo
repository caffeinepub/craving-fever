import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

actor {
  type Time = Time.Time;

  type Post = {
    id : Nat;
    content : Text;
    author : Text;
    timestamp : Time;
    likes : Nat;
  };

  module Post {
    public func compare(post1 : Post, post2 : Post) : Order.Order {
      Nat.compare(post2.id, post1.id);
    };
  };

  type FoodLogEntry = {
    id : Nat;
    foodName : Text;
    description : Text;
    date : Text;
    timestamp : Time;
  };

  module FoodLogEntry {
    public func compare(entry1 : FoodLogEntry, entry2 : FoodLogEntry) : Order.Order {
      Nat.compare(entry2.id, entry1.id);
    };
  };

  type CravingTale = {
    title : Text;
    content : Text;
    category : Text;
    emoji : Text;
  };

  module CravingTale {
    public func compare(tale1 : CravingTale, tale2 : CravingTale) : Order.Order {
      Text.compare(tale1.title, tale2.title);
    };

    public func compareByCategory(tale1 : CravingTale, tale2 : CravingTale) : Order.Order {
      Text.compare(tale1.category, tale2.category);
    };
  };

  type Stats = {
    totalPosts : Nat;
    totalLogEntries : Nat;
    totalTales : Nat;
  };

  let posts = Map.empty<Nat, Post>();
  let foodLogs = Map.empty<Principal, Map.Map<Nat, FoodLogEntry>>();
  let tales = Map.empty<Nat, CravingTale>();

  var nextPostId = 1;
  var nextLogId = 1;

  // Pre-seed Craving Tales
  let initialTales : [(Nat, CravingTale)] = [
    (
      1,
      {
        title = "The Spicy Endorphin Rush";
        content = "Did you know spicy foods trigger endorphins, similar to a runner's high? That's why many crave that burning sensation!";
        category = "science";
        emoji = "🌶️";
      },
    ),
    (
      2,
      {
        title = "Pickle Pregnancies";
        content = "Pickles are one of the most common pregnancy cravings, possibly due to changing sodium levels in the body.";
        category = "weird";
        emoji = "🥒";
      },
    ),
    (
      3,
      {
        title = "Sweet Tooth Origins";
        content = "Humans evolved to crave sweet foods because they were a reliable source of energy in ancient times.";
        category = "science";
        emoji = "🍭";
      },
    ),
    (
      4,
      {
        title = "Cheese Obsession";
        content = "Cheese contains casein, which releases opiates in the brain, making it highly craveable for many people.";
        category = "science";
        emoji = "🧀";
      },
    ),
    (
      5,
      {
        title = "Salty Snacks & Dehydration";
        content = "Craving salty foods can be a sign of dehydration or mineral imbalance. Listen to your body!";
        category = "health";
        emoji = "🥨";
      },
    ),
    (
      6,
      {
        title = "Midnight Cravings";
        content = "Late-night food cravings are more likely due to your body's natural circadian rhythm changes in the evening.";
        category = "science";
        emoji = "🌙";
      },
    ),
  ];

  for ((id, tale) in initialTales.values()) {
    tales.add(id, tale);
  };

  // Community Posts (Craving Confessions)
  public shared ({ caller }) func createPost(content : Text, author : Text) : async Nat {
    let postId = nextPostId;
    nextPostId += 1;

    let newPost : Post = {
      id = postId;
      content;
      author;
      timestamp = Time.now();
      likes = 0;
    };

    posts.add(postId, newPost);
    postId;
  };

  public query ({ caller }) func getAllPosts() : async [Post] {
    posts.values().toArray().sort();
  };

  public shared ({ caller }) func likePost(postId : Nat) : async Nat {
    switch (posts.get(postId)) {
      case (null) { Runtime.trap("Post not found") };
      case (?post) {
        let updatedPost : Post = {
          id = postId;
          content = post.content;
          author = post.author;
          timestamp = post.timestamp;
          likes = post.likes + 1;
        };
        posts.add(postId, updatedPost);
        updatedPost.likes;
      };
    };
  };

  // Food Log (Follow Your Feast)
  public shared ({ caller }) func addFoodLog(foodName : Text, description : Text, date : Text) : async Nat {
    let logId = nextLogId;
    nextLogId += 1;

    let newEntry : FoodLogEntry = {
      id = logId;
      foodName;
      description;
      date;
      timestamp = Time.now();
    };

    let userLogs = switch (foodLogs.get(caller)) {
      case (null) { Map.empty<Nat, FoodLogEntry>() };
      case (?logs) { logs };
    };

    userLogs.add(logId, newEntry);
    foodLogs.add(caller, userLogs);

    logId;
  };

  public query ({ caller }) func getMyLogs() : async [FoodLogEntry] {
    switch (foodLogs.get(caller)) {
      case (null) { [] };
      case (?logs) { logs.values().toArray().sort() };
    };
  };

  public query ({ caller }) func getAllLogs() : async [FoodLogEntry] {
    foodLogs.values().flatMap<[FoodLogEntry], FoodLogEntry>(
      func(userLogs) { userLogs.values() }
    ).toArray();
  };

  // Craving Tales (Did You Know? Cards)
  public query ({ caller }) func getAllTales() : async [CravingTale] {
    tales.values().toArray().sort();
  };

  public query ({ caller }) func getTalesByCategory(category : Text) : async [CravingTale] {
    tales.values().toArray().filter(
      func(tale) {
        tale.category == category;
      }
    );
  };

  // Stats
  public query ({ caller }) func getStats() : async Stats {
    var totalLogEntries = 0;
    for (userLogs in foodLogs.values()) {
      totalLogEntries += userLogs.size();
    };

    {
      totalPosts = posts.size();
      totalLogEntries;
      totalTales = tales.size();
    };
  };
};
