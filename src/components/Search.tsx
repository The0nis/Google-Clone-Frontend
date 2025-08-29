import { useEffect, useState } from "react";
import { getFiles } from "@/lib/actions/file.actions";
import Thumbnail from "@/components/Thumbnail";
import FormattedDateTime from "@/components/FormattedDateTime";
import { useDebounce } from "use-debounce";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandEmpty,
  CommandSeparator,
} from "@/components/ui/command";

const Search = () => {
  const [query, setQuery] = useState("");
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("query") || "";
  const [results, setResults] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const path = useLocation().pathname;
  const [debouncedQuery] = useDebounce(query, 300);

  useEffect(() => {
    const fetchFiles = async () => {
      if (debouncedQuery.length === 0) {
        setResults([]);
        setOpen(false);
        return navigate(path.replace(searchParams.toString(), ""));
      }

      const files = await getFiles({ types: [], searchText: debouncedQuery });
      setResults(files as any[]);
      setOpen(true);
    };

    fetchFiles();
  }, [debouncedQuery, navigate, path, searchParams]);

  useEffect(() => {
    if (!searchQuery) {
      setQuery("");
    }
  }, [searchQuery]);

  const handleClickItem = (file: any) => {
    setOpen(false);
    setResults([]);

    navigate(
      `/${
        file.type === "video" || file.type === "audio"
          ? "media"
          : file.type + "s"
      }?query=${query}`,
    );
  };

  return (
    <div className={"relative w-full"}>
      <Command className={"w-full"}>
        <CommandInput
          value={query}
          placeholder={"Search..."}
          onValueChange={(value) => setQuery(value)}
          className={"w-full"}
        />
        {open && (
          <CommandList>
            <CommandEmpty>{"No files found"}</CommandEmpty>
            <CommandGroup heading={"Search Results"}>
              {results?.length > 0 &&
                results.map((file) => (
                  <CommandItem
                    key={file?.id}
                    onSelect={() => handleClickItem(file)}
                    className={"flex items-center justify-between"}
                  >
                    <div className={"flex items-center gap-4"}>
                      <Thumbnail
                        type={file.type}
                        extension={file.extension}
                        url={file.url}
                        className={"size-9 min-w-9"}
                      />
                      <p className={"subtitle-2 line-clamp-1 text-light-100"}>
                        {file.name}
                      </p>
                    </div>
                    <FormattedDateTime
                      date={file.lastModified}
                      className={"caption line-clamp-1 text-light-200"}
                    />
                  </CommandItem>
                ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={"Suggestions"}>
              <CommandItem onSelect={() => setQuery("documents")}>
                {"Documents"}
              </CommandItem>
              <CommandItem onSelect={() => setQuery("drive")}>
                {"Drive"}
              </CommandItem>
              <CommandItem onSelect={() => setQuery("public page")}>
                {"Public Page"}
              </CommandItem>
            </CommandGroup>
          </CommandList>
        )}
      </Command>
    </div>
  );
};

export default Search;
