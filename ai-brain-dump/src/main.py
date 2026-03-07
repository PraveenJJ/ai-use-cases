from .retriever import retrieve
from .generator import generate_answer

def main():
    question = input("Ask a question: ")

    retrieved_chunks = retrieve(question)
    answer = generate_answer(question, retrieved_chunks)

    print("\nAnswer:\n")
    print(answer)


if __name__ == "__main__":
    main()