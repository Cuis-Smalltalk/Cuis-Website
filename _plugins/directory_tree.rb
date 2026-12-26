require 'rouge'

class DirectoryTree < Rouge::RegexLexer
  title 'Directory tree'
  desc 'Folders and files, as shown by the tree command'
  tag 'tree'

  state :root do
    rule %r/\n/, Text
    rule %r/[│├└─[:blank:]]+/, Punctuation
    rule %r/[^\n]+\/$/, Name::Namespace
    rule %r/[^\n]+/, Name::Entity
  end
end
