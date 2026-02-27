import { useState } from "react";
import "./App.css";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const TITLES = [
  { id: "oop",  label: "OOP",  full: "Object-Oriented Programming", color: "pink"   },
  { id: "html", label: "HTML", full: "HyperText Markup Language",    color: "cyan"   },
  { id: "css",  label: "CSS",  full: "Cascading Style Sheets",       color: "purple" },
];

const inheritanceCode = `# ------------------------------------------
#  INHERITANCE - Python Example
# ------------------------------------------

class Animal:
    """Parent / Base class"""
    def __init__(self, name: str):
        self.name = name

    def speak(self) -> str:
        return f"{self.name} makes a sound."

    def __repr__(self) -> str:
        return f"Animal(name={self.name!r})"


class Dog(Animal):          # Dog inherits from Animal
    """Child / Derived class"""
    def __init__(self, name: str, breed: str):
        super().__init__(name)    # call parent __init__
        self.breed = breed

    def speak(self) -> str:    # override parent method
        return f"{self.name} says: Woof!"

    def fetch(self) -> str:    # new method unique to Dog
        return f"{self.name} fetches the ball!"


class Cat(Animal):          # Cat also inherits from Animal
    def speak(self) -> str:
        return f"{self.name} says: Meow!"


# -- Demo --
if __name__ == "__main__":
    generic = Animal("Generic")
    dog     = Dog("Rex", "Labrador")
    cat     = Cat("Whiskers")

    print(generic.speak())    # Generic makes a sound.
    print(dog.speak())        # Rex says: Woof!
    print(dog.fetch())        # Rex fetches the ball!
    print(cat.speak())        # Whiskers says: Meow!

    print(isinstance(dog, Animal))  # True - Dog IS-A Animal`;

const abstractionCode = `from abc import ABC, abstractmethod

# ------------------------------------------
#  ABSTRACTION - Python Example
# ------------------------------------------

class Shape(ABC):
    """Abstract base class - cannot be instantiated directly."""

    @abstractmethod
    def area(self) -> float:
        """Every shape MUST implement area()."""
        ...

    @abstractmethod
    def perimeter(self) -> float:
        """Every shape MUST implement perimeter()."""
        ...

    def describe(self) -> str:    # concrete shared method
        return (
            f"{type(self).__name__}: "
            f"area={self.area():.2f}, "
            f"perimeter={self.perimeter():.2f}"
        )


class Circle(Shape):
    def __init__(self, radius: float):
        self.radius = radius

    def area(self) -> float:
        import math
        return math.pi * self.radius ** 2

    def perimeter(self) -> float:
        import math
        return 2 * math.pi * self.radius


class Rectangle(Shape):
    def __init__(self, width: float, height: float):
        self.width  = width
        self.height = height

    def area(self) -> float:
        return self.width * self.height

    def perimeter(self) -> float:
        return 2 * (self.width + self.height)


# -- Demo --
if __name__ == "__main__":
    shapes = [Circle(5), Rectangle(4, 6)]

    for shape in shapes:
        print(shape.describe())
    # Circle:    area=78.54, perimeter=31.42
    # Rectangle: area=24.00, perimeter=20.00

    # s = Shape() would raise TypeError`;

const polymorphismCode = `# ------------------------------------------
#  POLYMORPHISM - Python Example
# ------------------------------------------

class Vehicle:
    def __init__(self, brand: str):
        self.brand = brand

    def move(self) -> str:
        return f"{self.brand} is moving."

    def fuel_type(self) -> str:
        return "Unknown fuel"


class Car(Vehicle):
    def move(self) -> str:
        return f"{self.brand} is driving on the road."

    def fuel_type(self) -> str:
        return "Petrol / Diesel"


class Boat(Vehicle):
    def move(self) -> str:
        return f"{self.brand} is sailing on water."

    def fuel_type(self) -> str:
        return "Marine diesel"


class Plane(Vehicle):
    def move(self) -> str:
        return f"{self.brand} is flying through the air."

    def fuel_type(self) -> str:
        return "Jet fuel (Avgas)"


def describe_vehicle(vehicle: Vehicle) -> None:
    """Works with ANY Vehicle subclass - polymorphism in action."""
    print(f"  > {vehicle.move()}")
    print(f"    Fuel: {vehicle.fuel_type()}")


# -- Demo --
if __name__ == "__main__":
    fleet = [
        Car("Toyota"),
        Boat("Yamaha"),
        Plane("Boeing"),
    ]

    print("Fleet status:")
    for v in fleet:
        describe_vehicle(v)    # same call, different behaviour`;

const encapsulationCode = `# ------------------------------------------
#  ENCAPSULATION - Python Example
# ------------------------------------------

class BankAccount:
    """Demonstrates public, protected, and private attributes."""

    def __init__(self, owner: str, initial_balance: float = 0.0):
        self.owner          = owner            # public
        self._bank_name     = "MyBank"         # protected (convention)
        self.__balance      = initial_balance  # private (name-mangled)
        self.__transactions = []

    # -- Property: read-only access to balance --
    @property
    def balance(self) -> float:
        return self.__balance

    # -- Controlled methods (public interface) --
    def deposit(self, amount: float) -> None:
        if amount <= 0:
            raise ValueError("Deposit must be positive.")
        self.__balance += amount
        self.__transactions.append(f"+{amount:.2f}")
        print(f"Deposited R{amount:.2f}. Balance: R{self.__balance:.2f}")

    def withdraw(self, amount: float) -> None:
        if amount <= 0:
            raise ValueError("Withdrawal must be positive.")
        if amount > self.__balance:
            raise ValueError("Insufficient funds.")
        self.__balance -= amount
        self.__transactions.append(f"-{amount:.2f}")
        print(f"Withdrew  R{amount:.2f}. Balance: R{self.__balance:.2f}")

    def get_statement(self) -> str:
        history = ", ".join(self.__transactions) or "No transactions"
        return (
            f"Account: {self.owner} | "
            f"Balance: R{self.__balance:.2f} | "
            f"History: [{history}]"
        )


# -- Demo --
if __name__ == "__main__":
    acc = BankAccount("Thabo", 1000.00)

    acc.deposit(500)          # Deposited R500.00. Balance: R1500.00
    acc.withdraw(200)         # Withdrew  R200.00. Balance: R1300.00

    print(acc.balance)        # 1300.0  (read-only property)
    print(acc.get_statement())

    # print(acc.__balance) would raise AttributeError`;

const PILLARS = [
  {
    id: "inheritance",
    icon: "🧬",
    color: "cyan",
    preview: "A class acquires properties and methods from a parent class, promoting code reuse.",
    definition:
      "Inheritance is an OOP mechanism where a child class (subclass) acquires the properties and behaviours of a parent class (superclass). It models an is-a relationship, allowing code reuse and class hierarchies. The child class can extend or override the parent's functionality.",
    code: inheritanceCode,
  },
  {
    id: "abstraction",
    icon: "🎭",
    color: "pink",
    preview: "Hide complex implementation details and show only essential features to the user.",
    definition:
      "Abstraction is the process of hiding complex implementation details and exposing only the necessary, relevant features of an object. In Python, abstraction is achieved using Abstract Base Classes (ABC) — a class that declares abstract methods which every subclass MUST implement.",
    code: abstractionCode,
  },
  {
    id: "polymorphism",
    icon: "🔀",
    color: "purple",
    preview: "One interface, many forms. Methods behave differently based on the object calling them.",
    definition:
      "Polymorphism means many forms. It allows objects of different classes to be treated as objects of a common superclass. The same method name behaves differently depending on the object invoking it. Python supports method overriding (runtime polymorphism) and duck typing.",
    code: polymorphismCode,
  },
  {
    id: "encapsulation",
    icon: "🔒",
    color: "gold",
    preview: "Bundle data and methods together, restricting direct access to protect object integrity.",
    definition:
      "Encapsulation is the bundling of data (attributes) and methods that operate on that data into a single unit (class), while restricting direct access. Python uses naming conventions: public (name), protected (_name), and private (__name) attributes, plus the @property decorator for controlled access.",
    code: encapsulationCode,
  },
];

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function TitleChip({ item, isOpen, onToggle }) {
  return (
    <div className="title-group">
      <button
        className={`title-chip title-chip--${item.color}${isOpen ? " title-chip--open" : ""}`}
        onClick={onToggle}
      >
        {item.label}
        <span className={`arrow${isOpen ? " arrow--up" : ""}`}>&#9662;</span>
      </button>
      <div className={`full-title${isOpen ? " full-title--open" : ""}`}>
        <span className={`full-title-text full-title-text--${item.color}`}>
          {item.full}
        </span>
      </div>
    </div>
  );
}

function PillarCard({ pillar, onClick }) {
  return (
    <div
      className={`pillar-card pillar-card--${pillar.color}`}
      onClick={() => onClick(pillar)}
    >
      <div className="pillar-card__header">
        <div>
          <div className={`pillar-name pillar-name--${pillar.color}`}>
            {pillar.id.toUpperCase()}
          </div>
          <div className="pillar-hint">click to explore &#8594;</div>
        </div>
        <div className={`pillar-icon pillar-icon--${pillar.color}`}>
          {pillar.icon}
        </div>
      </div>
      <div className="pillar-preview">{pillar.preview}</div>
    </div>
  );
}

function Modal({ pillar, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!pillar) return null;

  function handleCopy() {
    navigator.clipboard.writeText(pillar.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleOverlay(e) {
    if (e.target.classList.contains("modal-overlay")) onClose();
  }

  return (
    <div className="modal-overlay" onClick={handleOverlay}>
      <div className="modal">
        <div className="modal__header">
          <h2 className={`modal__title modal__title--${pillar.color}`}>
            {pillar.icon}&nbsp;&nbsp;{pillar.id.toUpperCase()}
          </h2>
          <button className="modal__close" onClick={onClose}>
            &#x2715;
          </button>
        </div>

        <div className="modal__body">
          <div className="def-block">
            <p className="def-label">Definition</p>
            <p className={`def-text def-text--${pillar.color}`}>
              {pillar.definition}
            </p>
          </div>

          <div className="code-block">
            <div className="code-bar">
              <div className="code-dots">
                <span className="dot dot--red"></span>
                <span className="dot dot--yellow"></span>
                <span className="dot dot--green"></span>
              </div>
              <span className="code-filename">{pillar.id}.py</span>
              <button className="code-copy" onClick={handleCopy}>
                {copied ? "COPIED!" : "COPY"}
              </button>
            </div>
            <pre className="code-pre">
              <code>{pillar.code}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [openTitle, setOpenTitle] = useState(null);
  const [activeModal, setActiveModal] = useState(null);

  function toggleTitle(id) {
    setOpenTitle((prev) => (prev === id ? null : id));
  }

  return (
    <div className="app">
      <div className="bg-glow" aria-hidden="true"></div>

      <header className="header">
        <div className="title-row">
          {TITLES.map((item) => (
            <TitleChip
              key={item.id}
              item={item}
              isOpen={openTitle === item.id}
              onToggle={() => toggleTitle(item.id)}
            />
          ))}
        </div>
        <p className="subtitle">
          // click any title to expand &nbsp;&#183;&nbsp; click a pillar to explore
        </p>
      </header>

      <main className="main">
        <div className="section-label">
          <span>Four Pillars of OOP</span>
        </div>
        <div className="pillars-grid">
          {PILLARS.map((pillar) => (
            <PillarCard
              key={pillar.id}
              pillar={pillar}
              onClick={setActiveModal}
            />
          ))}
        </div>
      </main>

      <footer className="footer">
        OOP &#183; HTML &#183; CSS &#8212; Interactive Study Guide
      </footer>

      <Modal pillar={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}