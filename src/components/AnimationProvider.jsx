import { useEffect } from "react";

function AnimationProvider({ children }) {

  useEffect(() => {

    const processed = new WeakSet();


    const prepareElement = (element) => {

      if (
        !(element instanceof HTMLElement) ||
        processed.has(element)
      ) {
        return;
      }


      processed.add(element);


      if (
        element.classList.contains("reveal")
      ) {

        observer.observe(element);

      }


      if (
        element.hasAttribute("data-stagger")
      ) {

        const delay =
          Number(
            element.getAttribute("data-stagger")
          ) || 80;


        Array.from(element.children).forEach(
          (child, index) => {

            if (
              child instanceof HTMLElement
            ) {

              child.style.transitionDelay =
                `${index * delay}ms`;

            }

          }
        );

      }


      element
        .querySelectorAll(".reveal")
        .forEach((child) => {

          if (!processed.has(child)) {

            processed.add(child);
            observer.observe(child);

          }

        });


      element
        .querySelectorAll("[data-stagger]")
        .forEach((group) => {

          if (
            group instanceof HTMLElement
          ) {

            const delay =
              Number(
                group.getAttribute(
                  "data-stagger"
                )
              ) || 80;


            Array.from(
              group.children
            ).forEach(
              (child, index) => {

                if (
                  child instanceof HTMLElement
                ) {

                  child.style.transitionDelay =
                    `${index * delay}ms`;

                }

              }
            );

          }

        });

    };


    const observer =
      new IntersectionObserver(

        (entries) => {

          entries.forEach((entry) => {

            if (
              entry.isIntersecting
            ) {

              entry.target.classList.add(
                "in-view"
              );

              observer.unobserve(
                entry.target
              );

            }

          });

        },

        {
          threshold: 0.1
        }

      );


    document
      .querySelectorAll(".reveal")
      .forEach((element) => {

        prepareElement(element);

      });


    document
      .querySelectorAll("[data-stagger]")
      .forEach((element) => {

        prepareElement(element);

      });


    const mutationObserver =
      new MutationObserver(
        (mutations) => {

          mutations.forEach(
            (mutation) => {

              mutation
                .addedNodes
                .forEach(
                  (node) => {

                    if (
                      node instanceof HTMLElement
                    ) {

                      prepareElement(node);

                    }

                  }
                );

            }
          );

        }
      );


    mutationObserver.observe(
      document.body,
      {
        childList: true,
        subtree: true
      }
    );


    return () => {

      observer.disconnect();

      mutationObserver.disconnect();

    };

  }, []);


  return children;

}


export default AnimationProvider;